import { Resend } from "resend";
import { z } from "zod";

import {
  canonicalClientAddress,
  checkRateLimit,
} from "@/lib/security/rate-limit";
import { readBoundedJson, RequestBodyError } from "@/lib/security/body";
import { escapeEmailText, normalizePlainText } from "@/lib/security/text";
import { verifyTurnstile } from "@/lib/security/turnstile";

const schema = z
  .object({
    name: z.string().trim().min(2).max(100),
    email: z.email().max(200),
    projectType: z.enum([
      "automation",
      "mvp",
      "product",
      "web-application",
      "consulting",
      "hiring",
      "other",
    ]),
    description: z.string().trim().min(20).max(3000),
    company: z.string().trim().max(160),
    budget: z.string().max(80),
    timeline: z.string().trim().max(160),
    website: z.union([z.literal(""), z.url().max(300)]),
    addressLine: z.string().max(0),
    turnstileToken: z.string().max(2048),
  })
  .strict();

export async function POST(request: Request) {
  const globalLimit = checkRateLimit("contact:global", 60, 60_000);
  if (!globalLimit.allowed)
    return Response.json(
      {
        message:
          "Inquiry delivery is temporarily busy. Please email Ilyas directly.",
      },
      {
        status: 503,
        headers: { "Retry-After": String(globalLimit.retryAfter) },
      },
    );
  const address = canonicalClientAddress(request.headers);
  const limit = checkRateLimit(`contact:${address}`, 3, 30 * 60 * 1000);
  if (!limit.allowed)
    return Response.json(
      { message: "Please wait before sending another inquiry." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  let body: unknown;
  try {
    body = await readBoundedJson(request, 16_000);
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
  const parsed = schema.safeParse(body);
  if (!parsed.success)
    return Response.json(
      { message: "Please check the inquiry fields." },
      { status: 400 },
    );
  if (!(await verifyTurnstile(parsed.data.turnstileToken, "contact_submit")))
    return Response.json(
      {
        message:
          "Bot protection could not verify the inquiry. Please try again or use email.",
      },
      { status: 400 },
    );

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL ?? "ilyasdal@proton.me";
  if (!apiKey || !from) {
    if (process.env.NODE_ENV === "production")
      return Response.json(
        {
          message:
            "Email delivery is temporarily unavailable. Please email Ilyas directly.",
        },
        { status: 503 },
      );
    return Response.json(
      { message: "Development delivery accepted." },
      { status: 202, headers: { "Cache-Control": "no-store" } },
    );
  }

  const values = parsed.data;
  const text = [
    `Name: ${escapeEmailText(normalizePlainText(values.name))}`,
    `Email: ${values.email}`,
    `Project type: ${values.projectType}`,
    values.company
      ? `Company: ${escapeEmailText(normalizePlainText(values.company))}`
      : "",
    values.budget ? `Budget: ${values.budget}` : "",
    values.timeline
      ? `Timeline: ${escapeEmailText(normalizePlainText(values.timeline))}`
      : "",
    values.website ? `Website: ${values.website}` : "",
    "",
    escapeEmailText(normalizePlainText(values.description)),
  ]
    .filter((line) => line !== "")
    .join("\n");
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const resend = new Resend(apiKey);
    const delivery = resend.emails.send(
      {
        from,
        to,
        replyTo: values.email,
        subject: `Portfolio inquiry: ${values.projectType}`,
        text,
      },
      { idempotencyKey: crypto.randomUUID() },
    );
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(
        () => reject(new Error("Email delivery timed out.")),
        8000,
      );
    });
    const { error } = await Promise.race([delivery, timeout]);
    if (error)
      return Response.json(
        {
          message:
            "Email delivery is temporarily unavailable. Please email Ilyas directly.",
        },
        { status: 502 },
      );
    return Response.json(
      { message: "Inquiry sent." },
      { status: 202, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return Response.json(
      {
        message:
          "Email delivery is temporarily unavailable. Please email Ilyas directly.",
      },
      { status: 502 },
    );
  } finally {
    if (timer) clearTimeout(timer);
  }
}
