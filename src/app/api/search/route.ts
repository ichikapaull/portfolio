import { getPayload } from "payload";

import config from "@payload-config";
import { primaryNavigation, secondaryNavigation } from "@/config/site";
import { projects } from "@/content/projects";
import { visiblePosts } from "@/content/posts";
import {
  checkRateLimit,
  canonicalClientAddress,
} from "@/lib/security/rate-limit";
import { isEnabledLocale } from "@/lib/i18n/locale";

type SearchResult = {
  type: "page" | "project" | "writing";
  title: string;
  description: string;
  url: string;
  meta?: string;
};
const text = (value: unknown) => (typeof value === "string" ? value : "");

const pageDescriptions: Record<string, string> = {
  "/projects": "Selected products and technical case studies.",
  "/services": "Software services and ways to work together.",
  "/writing": "Essays, tutorials, build logs, and notes.",
  "/about": "Approach, background, and product-building perspective.",
  "/contact": "Start a project conversation by email or form.",
  "/now": "A manually maintained current working note.",
  "/resume": "Printable web résumé and verified experience.",
  "/uses": "Known tools and working environment.",
  "/stackon": "The software company founded and operated by Ilyas.",
  "/privacy": "Privacy behavior in plain language.",
  "/comment-policy": "Moderation and discussion guidelines.",
};

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = (url.searchParams.get("q") ?? "").trim().slice(0, 80);
  const requestedLocale = url.searchParams.get("locale") ?? "en";
  if (!isEnabledLocale(requestedLocale))
    return Response.json(
      { results: [] },
      { status: 400, headers: { "X-Robots-Tag": "noindex" } },
    );
  const locale = requestedLocale;
  const globalLimit = checkRateLimit("search:global", 600, 60_000);
  if (!globalLimit.allowed)
    return Response.json(
      { results: [] },
      {
        status: 503,
        headers: {
          "Retry-After": String(globalLimit.retryAfter),
          "X-Robots-Tag": "noindex",
        },
      },
    );
  const limit = checkRateLimit(
    `search:${canonicalClientAddress(request.headers)}`,
    60,
    60_000,
  );
  if (!limit.allowed)
    return Response.json(
      { results: [] },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfter),
          "X-Robots-Tag": "noindex",
        },
      },
    );
  const normalized = q.toLocaleLowerCase(locale);
  const matches = (value: string) =>
    !normalized || value.toLocaleLowerCase(locale).includes(normalized);
  const pages: SearchResult[] = [...primaryNavigation, ...secondaryNavigation]
    .filter((item) =>
      matches(`${item.label} ${pageDescriptions[item.href] ?? ""}`),
    )
    .map((item) => ({
      type: "page",
      title: item.label,
      description: pageDescriptions[item.href] ?? "Site page",
      url: `/${locale}${item.href}`,
      meta: "Page",
    }));

  const repositoryMode = process.env.CONTENT_SOURCE !== "cms";
  let projectResults: SearchResult[] = repositoryMode
    ? projects
        .filter((project) =>
          matches(
            `${project.title} ${project.summary} ${project.capabilities.join(" ")}`,
          ),
        )
        .map((project) => ({
          type: "project",
          title: project.title,
          description: project.summary,
          url: `/${locale}/projects/${project.slug}`,
          meta: project.stageLabel,
        }))
    : [];
  let writingResults: SearchResult[] = repositoryMode
    ? visiblePosts
        .filter((post) =>
          matches(`${post.title} ${post.excerpt} ${post.tags.join(" ")}`),
        )
        .map((post) => ({
          type: "writing",
          title: post.title,
          description: post.excerpt,
          url: `/${locale}/writing/${post.slug}`,
          meta: post.statusLabel,
        }))
    : [];

  if (process.env.CONTENT_SOURCE === "cms" && q.length >= 2) {
    try {
      const payload = await getPayload({ config });
      const [projectDocs, postDocs] = await Promise.all([
        payload.find({
          collection: "projects",
          where: {
            and: [
              { _status: { equals: "published" } },
              { readyLocales: { contains: locale } },
              { title: { contains: q } },
            ],
          },
          locale,
          fallbackLocale: false,
          draft: false,
          overrideAccess: false,
          depth: 0,
          limit: 8,
          select: {
            title: true,
            shortSummary: true,
            slug: true,
            projectStage: true,
          },
        }),
        payload.find({
          collection: "posts",
          where: {
            and: [
              { _status: { equals: "published" } },
              { readyLocales: { contains: locale } },
              { title: { contains: q } },
            ],
          },
          locale,
          fallbackLocale: false,
          draft: false,
          overrideAccess: false,
          depth: 0,
          limit: 8,
          select: { title: true, excerpt: true, slug: true, contentType: true },
        }),
      ]);
      projectResults = projectDocs.docs.map((project) => ({
        type: "project",
        title: text(project.title),
        description: text(project.shortSummary),
        url: `/${locale}/projects/${text(project.slug)}`,
        meta: text(project.projectStage),
      }));
      writingResults = postDocs.docs.map((post) => ({
        type: "writing",
        title: text(post.title),
        description: text(post.excerpt),
        url: `/${locale}/writing/${text(post.slug)}`,
        meta: text(post.contentType),
      }));
    } catch {
      return Response.json(
        { results: pages, unavailable: true },
        { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
      );
    }
  }

  return Response.json(
    { results: [...pages, ...projectResults, ...writingResults].slice(0, 16) },
    {
      headers: {
        "Cache-Control": "private, max-age=30",
        "X-Robots-Tag": "noindex",
      },
    },
  );
}
