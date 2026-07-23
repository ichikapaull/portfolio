import "server-only";

import { cache } from "react";
import { unstable_cache } from "next/cache";
import { draftMode, headers } from "next/headers";
import { getPayload } from "payload";

import config from "@payload-config";
import { visiblePosts as repositoryPosts } from "@/content/posts";
import { projects as repositoryProjects } from "@/content/projects";
import {
  engagements as repositoryEngagements,
  services as repositoryServices,
} from "@/content/services";
import {
  primaryNavigation,
  secondaryNavigation,
  siteConfig,
} from "@/config/site";
import type {
  Category as CMSCategory,
  Comment as CMSComment,
  Media as CMSMedia,
  Post as CMSPost,
  Project as CMSProject,
  Service as CMSService,
  Tag as CMSTag,
} from "@/payload-types";
import type {
  Engagement,
  Locale,
  MediaAsset,
  Post,
  PostBlock,
  Project,
  ProjectSection,
  PublicComment,
  Service,
} from "@/types/content";

const usesCMS = () => process.env.CONTENT_SOURCE === "cms";
const safeLocale = (locale: Locale) => (locale === "tr" ? "tr" : "en");

type LexicalNode = {
  type?: string;
  tag?: string;
  text?: string;
  children?: LexicalNode[];
  fields?: Record<string, unknown>;
};

type LexicalValue = { root?: { children?: LexicalNode[] } } | null | undefined;

function nodeText(node: LexicalNode): string {
  if (typeof node.text === "string") return node.text;
  return (node.children ?? [])
    .map(nodeText)
    .join(node.type === "linebreak" ? "\n" : "");
}

function richText(value: LexicalValue) {
  return (value?.root?.children ?? [])
    .map(nodeText)
    .map((text) => text.trim())
    .filter(Boolean)
    .join("\n\n");
}

function section(
  id: string,
  title: string,
  value: LexicalValue,
): ProjectSection | null {
  const text = richText(value);
  return text
    ? { id, title, paragraphs: text.split(/\n{2,}/).filter(Boolean) }
    : null;
}

const capabilityLabels = {
  ai: "AI",
  automation: "Automation",
  "web-products": "Web Products",
  "digital-systems": "Digital Systems",
} as const;

const stageLabels = {
  "in-development": "In development",
  ongoing: "Ongoing",
  completed: "Delivered",
  paused: "Paused",
  company: "Company",
  unspecified: "Status not supplied",
} as const;

function mapProject(document: CMSProject): Project {
  const overview = [
    section("context", "Context", document.context),
    section("research", "Research", document.research),
    section(
      "product-decisions",
      "Product decisions",
      document.productDecisions,
    ),
    section("design-decisions", "Design decisions", document.designDecisions),
  ].filter((value): value is ProjectSection => Boolean(value));
  const technical = [
    section(
      "technical-architecture",
      "Technical architecture",
      document.technicalArchitecture,
    ),
    section("challenges", "Challenges", document.challenges),
    section("lessons", "Lessons", document.lessons),
    section("future-plans", "Future plans", document.futurePlans),
  ].filter((value): value is ProjectSection => Boolean(value));

  return {
    slug: document.slug,
    title: document.title,
    summary: document.shortSummary,
    longSummary: document.longSummary || document.shortSummary,
    stage: document.projectStage,
    stageLabel: stageLabels[document.projectStage],
    role: document.role,
    problem: richText(document.problem),
    solution:
      richText(document.solution) || "The response is being documented.",
    capabilities: (document.capabilities ?? []).map(
      (value) => capabilityLabels[value],
    ),
    stack: (document.stack ?? []).map((item) => item.technology),
    theme: document.visualTreatment,
    featured: Boolean(document.featured),
    order: document.displayOrder,
    privateRepository: Boolean(document.privateRepository),
    repositoryUrl: document.repositoryUrl ?? undefined,
    liveUrl: document.liveUrl ?? undefined,
    cover: mapMedia(document.cover),
    gallery: (document.gallery ?? [])
      .map(mapMedia)
      .filter((asset): asset is MediaAsset => Boolean(asset)),
    evidence: (document.evidence ?? []).map((item) => ({
      value: item.value,
      label: item.label,
      context: item.context ?? `${item.value} ${item.label}`,
    })),
    overview,
    technical,
    missing: (document.missingItems ?? []).map((item) => item.item),
  };
}

function renderProject(document: unknown) {
  const value = document as Partial<CMSProject>;
  if (
    !value.title ||
    !value.slug ||
    !value.shortSummary ||
    !value.projectStage ||
    !value.role ||
    !value.problem
  )
    return null;
  return mapProject(value as CMSProject);
}

function mapMedia(
  value: CMSMedia | number | null | undefined,
): MediaAsset | undefined {
  if (typeof value !== "object" || !value) return undefined;
  const reading = value.sizes?.reading;
  const url = reading?.url ?? value.url;
  if (!url) return undefined;
  return {
    url,
    alt: value.alt,
    caption: value.caption ?? undefined,
    width: reading?.width ?? value.width ?? 1280,
    height: reading?.height ?? value.height ?? 720,
  };
}

function relationLabel(
  value: number | CMSCategory | CMSTag | null | undefined,
) {
  return typeof value === "object" && value ? value.label : "Uncategorized";
}

function safeId(value: string, fallback: string) {
  const normalized = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return normalized || fallback;
}

function lexicalBlocks(value: LexicalValue): PostBlock[] {
  const blocks: PostBlock[] = [];

  for (const [index, node] of (value?.root?.children ?? []).entries()) {
    const text = nodeText(node).trim();
    if (node.type === "heading" && text) {
      blocks.push({
        type: "heading",
        id: safeId(text, `section-${index + 1}`),
        text,
      });
      continue;
    }
    if (node.type === "quote" && text) {
      blocks.push({ type: "quote", text });
      continue;
    }
    if (node.type !== "block") {
      if (text) blocks.push({ type: "paragraph", text });
      continue;
    }

    const fields = node.fields ?? {};
    const blockType = String(fields.blockType ?? "");
    if (blockType === "callout") {
      blocks.push({
        type: "callout",
        title: String(fields.title ?? "Note"),
        text: String(fields.body ?? ""),
      });
    } else if (blockType === "code") {
      blocks.push({
        type: "code",
        code: String(fields.code ?? ""),
        language: String(fields.language ?? "text"),
        filename:
          typeof fields.filename === "string" ? fields.filename : undefined,
      });
    } else if (blockType === "mermaid") {
      blocks.push({
        type: "mermaid",
        source: String(fields.source ?? ""),
        title: String(fields.title ?? "Diagram"),
        description: String(fields.description ?? ""),
      });
    } else if (
      blockType === "embed" &&
      ["youtube", "x", "linkedin"].includes(String(fields.provider))
    ) {
      blocks.push({
        type: "embed",
        provider: fields.provider as "youtube" | "x" | "linkedin",
        resourceId: String(fields.resourceId ?? ""),
        title: String(fields.title ?? "Embedded publication"),
        description:
          typeof fields.description === "string"
            ? fields.description
            : undefined,
      });
    } else if (blockType === "divider") {
      blocks.push({
        type: "divider",
        label: typeof fields.label === "string" ? fields.label : undefined,
      });
    } else if (blockType === "mediaBlock") {
      const media = mapMedia(fields.media as CMSMedia | number | undefined);
      if (media) blocks.push({ type: "media", ...media });
    }
  }

  return blocks;
}

const contentTypeLabels = {
  article: "Article",
  essay: "Essay",
  tutorial: "Tutorial",
  "case-study": "Case Study",
  "personal-note": "Personal Note",
  "build-log": "Build Log",
} as const;

function mapPost(document: CMSPost): Post {
  const published = document._status === "published";
  return {
    sourceId: document.id,
    slug: document.slug,
    title: document.title,
    excerpt: document.excerpt,
    contentType: contentTypeLabels[document.contentType],
    category: relationLabel(document.category),
    tags: (document.tags ?? [])
      .map(relationLabel)
      .filter((label) => label !== "Uncategorized"),
    readingMinutes: document.readingMinutes ?? 1,
    status: published ? "published" : "draft",
    statusLabel: published ? "Published" : "Draft preview",
    publishedAt: document.publishedAt ?? undefined,
    updatedAt: document.substantivelyUpdatedAt ?? document.updatedAt,
    commentsEnabled: document.commentsEnabled !== false,
    blocks: lexicalBlocks(document.body),
  };
}

function renderPost(document: unknown) {
  const value = document as Partial<CMSPost>;
  if (
    !value.title ||
    !value.slug ||
    !value.excerpt ||
    !value.body ||
    !value.contentType ||
    !value.category
  )
    return null;
  return mapPost(value as CMSPost);
}

async function payloadClient() {
  return getPayload({ config });
}

async function previewUser(payload: Awaited<ReturnType<typeof payloadClient>>) {
  try {
    if (!(await draftMode()).isEnabled) return null;
    const authenticated = await payload.auth({ headers: await headers() });
    return (authenticated.user as { role?: string } | null)?.role === "admin"
      ? authenticated.user
      : null;
  } catch {
    return null;
  }
}

async function findCMSProjects(
  locale: Locale,
  user: Awaited<ReturnType<typeof previewUser>>,
) {
  const selectedLocale = safeLocale(locale);
  const payload = await payloadClient();
  const preview = Boolean(user);
  const result = await payload.find({
    collection: "projects",
    locale: selectedLocale,
    fallbackLocale: false,
    draft: preview,
    overrideAccess: false,
    user: user ?? undefined,
    depth: 1,
    limit: 100,
    pagination: false,
    sort: "displayOrder",
    where: preview
      ? {}
      : {
          and: [
            { _status: { equals: "published" } },
            { readyLocales: { contains: selectedLocale } },
          ],
        },
  });
  return result.docs
    .map(renderProject)
    .filter((document): document is Project => Boolean(document));
}

const cachedCMSProjects = unstable_cache(
  async (locale: Locale) => findCMSProjects(locale, null),
  ["public-projects"],
  { revalidate: 60, tags: ["public-projects"] },
);

export const getPublicProjects = cache(
  async (locale: Locale): Promise<Project[]> => {
    if (!usesCMS())
      return [...repositoryProjects].sort((a, b) => a.order - b.order);
    const payload = await payloadClient();
    const user = await previewUser(payload);
    return user ? findCMSProjects(locale, user) : cachedCMSProjects(locale);
  },
);

export async function getPublicProject(locale: Locale, slug: string) {
  const documents = await getPublicProjects(locale);
  return documents.find((project) => project.slug === slug);
}

async function findCMSPosts(
  locale: Locale,
  user: Awaited<ReturnType<typeof previewUser>>,
) {
  const selectedLocale = safeLocale(locale);
  const payload = await payloadClient();
  const preview = Boolean(user);
  const result = await payload.find({
    collection: "posts",
    locale: selectedLocale,
    fallbackLocale: false,
    draft: preview,
    overrideAccess: false,
    user: user ?? undefined,
    depth: 1,
    limit: 100,
    pagination: false,
    sort: "-publishedAt",
    where: preview
      ? {}
      : {
          and: [
            { _status: { equals: "published" } },
            { readyLocales: { contains: selectedLocale } },
            { publishedAt: { less_than_equal: new Date().toISOString() } },
          ],
        },
  });
  return result.docs
    .map(renderPost)
    .filter((document): document is Post => Boolean(document));
}

const cachedCMSPosts = unstable_cache(
  async (locale: Locale) => findCMSPosts(locale, null),
  ["public-posts"],
  { revalidate: 60, tags: ["public-posts"] },
);

export const getPublicPosts = cache(async (locale: Locale): Promise<Post[]> => {
  if (!usesCMS()) return repositoryPosts;
  const payload = await payloadClient();
  const user = await previewUser(payload);
  return user ? findCMSPosts(locale, user) : cachedCMSPosts(locale);
});

export async function getPublicPost(locale: Locale, slug: string) {
  const documents = await getPublicPosts(locale);
  return documents.find((post) => post.slug === slug);
}

function mapComment(document: CMSComment): PublicComment {
  return {
    id: document.id,
    displayName: document.displayName,
    body: document.body,
    createdAt: document.createdAt,
  };
}

export async function getApprovedComments(
  post: Post,
  locale: Locale,
): Promise<PublicComment[]> {
  if (!usesCMS() || !post.sourceId) return [];
  const selectedLocale = safeLocale(locale);
  const payload = await payloadClient();
  const result = await payload.find({
    collection: "comments",
    overrideAccess: false,
    depth: 0,
    limit: 100,
    pagination: false,
    sort: "createdAt",
    where: {
      and: [
        { post: { equals: post.sourceId } },
        { locale: { equals: selectedLocale } },
        { status: { equals: "approved" } },
      ],
    },
  });
  return result.docs.map(mapComment);
}

export async function getPublicServices(
  locale: Locale,
): Promise<{ services: Service[]; engagements: Engagement[] }> {
  if (!usesCMS())
    return { services: repositoryServices, engagements: repositoryEngagements };
  const selectedLocale = safeLocale(locale);
  const payload = await payloadClient();
  const result = await payload.find({
    collection: "services",
    locale: selectedLocale,
    fallbackLocale: false,
    overrideAccess: false,
    depth: 0,
    limit: 100,
    pagination: false,
    sort: "order",
    where: {
      and: [
        { enabled: { equals: true } },
        { readyLocales: { contains: selectedLocale } },
      ],
    },
  });
  const documents = result.docs as CMSService[];
  return {
    services: documents
      .filter((document) => document.entryKind === "service")
      .map((document) => ({
        slug: document.slug,
        title: document.name,
        summary: document.summary,
      })),
    engagements: documents
      .filter((document) => document.entryKind === "engagement-model")
      .map((document) => ({
        slug: document.slug,
        title: document.name,
        for: document.summary,
        outcomes: (document.deliverables ?? []).map((item) => item.item),
      })),
  };
}

export async function getPublicNow(locale: Locale) {
  if (!usesCMS()) return undefined;
  const selectedLocale = safeLocale(locale);
  const payload = await payloadClient();
  const result = await payload.find({
    collection: "now-updates",
    locale: selectedLocale,
    fallbackLocale: false,
    overrideAccess: false,
    depth: 0,
    limit: 1,
    sort: "-updatedAt",
    where: {
      and: [
        { active: { equals: true } },
        { readyLocales: { contains: selectedLocale } },
      ],
    },
  });
  const document = result.docs[0];
  return document
    ? {
        building: document.building,
        learning: document.learning ?? "",
        reading: document.reading ?? "",
        city: document.city,
        updatedAt: document.updatedAt,
      }
    : undefined;
}

export async function getPublicUses(locale: Locale) {
  if (!usesCMS()) return undefined;
  const selectedLocale = safeLocale(locale);
  const payload = await payloadClient();
  const result = await payload.find({
    collection: "uses-entries",
    locale: selectedLocale,
    fallbackLocale: false,
    overrideAccess: false,
    depth: 0,
    limit: 100,
    pagination: false,
    sort: "order",
    where: {
      and: [
        { enabled: { equals: true } },
        { readyLocales: { contains: selectedLocale } },
      ],
    },
  });
  return result.docs.map((document) => ({
    label: document.label,
    description: document.description ?? "",
    category: document.category,
  }));
}

export type PublicChrome = {
  name: string;
  title: string;
  specialization: string;
  description: string;
  availability: string;
  contactPrompt: string;
  email: string;
  calendlyUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  upworkUrl?: string;
  primary: { href: string; label: string }[];
  secondary: { href: string; label: string }[];
};

const routePaths = {
  home: "",
  projects: "/projects",
  services: "/services",
  writing: "/writing",
  about: "/about",
  now: "/now",
  resume: "/resume",
  uses: "/uses",
  stackon: "/stackon",
  contact: "/contact",
  privacy: "/privacy",
  "comment-policy": "/comment-policy",
} as const;

const repositoryChrome: PublicChrome = {
  ...siteConfig,
  primary: [...primaryNavigation],
  secondary: [...secondaryNavigation],
};

const cachedCMSChrome = unstable_cache(
  async (locale: Locale): Promise<PublicChrome> => {
    const payload = await payloadClient();
    const [settings, navigation] = await Promise.all([
      payload.findGlobal({
        slug: "site-settings",
        locale,
        fallbackLocale: false,
        overrideAccess: false,
        depth: 1,
      }),
      payload.findGlobal({
        slug: "navigation-settings",
        locale,
        fallbackLocale: false,
        overrideAccess: false,
        depth: 0,
      }),
    ]);
    const mapNavigation = (items: typeof navigation.primary) =>
      (items ?? [])
        .filter((item) => item.enabled !== false)
        .map((item) => ({ href: routePaths[item.route], label: item.label }));
    return {
      name: settings.siteTitle,
      title: settings.positioning,
      specialization: settings.specialization,
      description: settings.description ?? "",
      availability: settings.availability ?? "",
      contactPrompt: settings.contactPrompt ?? "",
      email: settings.contactEmailDisplay ?? "ilyasdal@proton.me",
      calendlyUrl: settings.calendlyUrl ?? undefined,
      githubUrl: settings.githubUrl ?? undefined,
      linkedinUrl: settings.linkedinUrl ?? undefined,
      upworkUrl: settings.upworkUrl ?? undefined,
      primary: mapNavigation(navigation.primary),
      secondary: mapNavigation(navigation.secondary),
    };
  },
  ["public-site-chrome"],
  { revalidate: 60, tags: ["public-site-chrome"] },
);

export async function getPublicChrome(locale: Locale) {
  return usesCMS() ? cachedCMSChrome(safeLocale(locale)) : repositoryChrome;
}
