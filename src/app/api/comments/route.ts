import { getPayload } from "payload";
import { z } from "zod";

import config from "@payload-config";
import { visiblePosts } from "@/content/posts";
import { createAbuseDigest } from "@/lib/security/abuse";
import {
  canonicalClientAddress,
  checkRateLimit,
} from "@/lib/security/rate-limit";
import { readBoundedJson, RequestBodyError } from "@/lib/security/body";
import { isSafeCommentText, normalizePlainText } from "@/lib/security/text";
import { verifyTurnstile } from "@/lib/security/turnstile";

const schema = z
  .object({
    displayName: z.string().trim().min(2).max(60),
    body: z.string().trim().min(2).max(1600),
    website: z.string().max(0),
    postSlug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    locale: z.enum(["en", "tr"]),
    turnstileToken: z.string().max(2048),
  })
  .strict();

export async function POST(request: Request) {
  const globalLimit = checkRateLimit("comment:global", 120, 60_000);
  if (!globalLimit.allowed)
    return Response.json(
      {
        message:
          "Comment submission is temporarily busy. Please try again shortly.",
      },
      {
        status: 503,
        headers: { "Retry-After": String(globalLimit.retryAfter) },
      },
    );
  const address = canonicalClientAddress(request.headers);
  const limit = checkRateLimit(`comment:${address}`, 4, 15 * 60 * 1000);
  if (!limit.allowed)
    return Response.json(
      { message: "Please wait before submitting another comment." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );

  let requestBody: unknown;
  try {
    requestBody = await readBoundedJson(request, 12_000);
  } catch (error) {
    if (error instanceof RequestBodyError)
      return Response.json(
        { message: error.message },
        { status: error.status },
      );
    return Response.json(
      { message: "The request could not be read." },
      { status: 400 },
    );
  }
  const parsed = schema.safeParse(requestBody);
  if (!parsed.success)
    return Response.json(
      { message: "Please check the comment fields." },
      { status: 400 },
    );
  const displayName = normalizePlainText(parsed.data.displayName);
  const body = normalizePlainText(parsed.data.body);
  if (!isSafeCommentText(displayName) || !isSafeCommentText(body))
    return Response.json(
      { message: "Comments accept plain text without links or markup." },
      { status: 400 },
    );
  if (!(await verifyTurnstile(parsed.data.turnstileToken, "comment_submit")))
    return Response.json(
      {
        message:
          "Bot protection could not verify the submission. Please try again.",
      },
      { status: 400 },
    );

  if (process.env.CONTENT_SOURCE === "cms") {
    const payload = await getPayload({ config });
    const post = await payload.find({
      collection: "posts",
      where: {
        and: [
          { slug: { equals: parsed.data.postSlug } },
          { _status: { equals: "published" } },
          { readyLocales: { contains: parsed.data.locale } },
        ],
      },
      limit: 1,
      depth: 0,
      overrideAccess: false,
      draft: false,
      locale: parsed.data.locale,
      fallbackLocale: false,
    });
    const target = post.docs[0];
    if (!target || !target.commentsEnabled)
      return Response.json(
        { message: "This publication is not accepting comments." },
        { status: 404 },
      );
    const abuse = createAbuseDigest(address);
    await payload.create({
      collection: "comments",
      overrideAccess: true,
      data: {
        post: target.id,
        displayName,
        body,
        locale: parsed.data.locale,
        status: "pending",
        abuseDigest: abuse?.digest,
        abuseDigestVersion: abuse?.version,
      },
    });
  } else if (!visiblePosts.some((post) => post.slug === parsed.data.postSlug)) {
    return Response.json(
      { message: "This publication is not accepting comments." },
      { status: 404 },
    );
  }

  return Response.json(
    { message: "Submitted for review." },
    { status: 202, headers: { "Cache-Control": "no-store" } },
  );
}
