import { getPayload } from "payload";

import config from "../src/payload.config";
import { posts } from "../src/content/posts";
import { projects } from "../src/content/projects";
import { engagements, services } from "../src/content/services";
import type { Post, PostBlock } from "../src/types/content";

if (process.env.ALLOW_CMS_SEED !== "true") {
  throw new Error(
    "Refusing to seed. Set ALLOW_CMS_SEED=true after confirming the target database.",
  );
}

const payload = await getPayload({ config });
const seedOperations = payload as unknown as {
  find: (
    options: Record<string, unknown>,
  ) => Promise<{ docs: { id: number }[] }>;
  update: (options: Record<string, unknown>) => Promise<unknown>;
  create: (options: Record<string, unknown>) => Promise<{ id: number }>;
};

function textNode(text: string) {
  return {
    type: "text",
    version: 1,
    text,
    detail: 0,
    format: 0,
    mode: "normal",
    style: "",
  };
}

function paragraphNode(text: string) {
  return {
    type: "paragraph",
    version: 1,
    children: [textNode(text.replace(/\s*\n+\s*/g, " "))],
    direction: "ltr" as const,
    format: "" as const,
    indent: 0,
    textFormat: 0,
    textStyle: "",
  };
}

function lexicalText(text: string) {
  return {
    root: {
      type: "root",
      version: 1,
      children: text
        .split(/\n{2,}/)
        .filter(Boolean)
        .map(paragraphNode),
      direction: "ltr" as const,
      format: "" as const,
      indent: 0,
    },
  };
}

function lexicalPostBody(post: Post) {
  const text = post.blocks
    .map((block: PostBlock, index) => {
      if (
        block.type === "heading" ||
        block.type === "quote" ||
        block.type === "paragraph"
      )
        return block.text;
      if (block.type === "callout") return `${block.title}: ${block.text}`;
      if (block.type === "code")
        return `Code example (${block.filename ?? block.language}):\n${block.code}`;
      if (block.type === "mermaid")
        return `${block.title}: ${block.description}\n${block.source}`;
      if (block.type === "embed")
        return `${block.title}: ${block.description ?? `${block.provider} resource ${block.resourceId}`}`;
      if (block.type === "media") return block.caption ?? block.alt;
      return block.label ?? `Section ${index + 1}`;
    })
    .join("\n\n");
  return lexicalText(text);
}

async function upsertBySlug(
  collection: "categories" | "tags" | "projects" | "posts" | "services",
  slug: string,
  data: Record<string, unknown>,
) {
  const draft = data._status === "draft";
  const existing = await seedOperations.find({
    collection,
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  if (existing.docs[0]) {
    await seedOperations.update({
      collection,
      id: existing.docs[0].id,
      data,
      draft,
      overrideAccess: true,
    });
    return existing.docs[0].id;
  }
  const created = await seedOperations.create({
    collection,
    data,
    draft,
    overrideAccess: true,
  });
  return created.id;
}

async function upsertUse(label: string, data: Record<string, unknown>) {
  const existing = await seedOperations.find({
    collection: "uses-entries",
    where: { label: { equals: label } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
    locale: "tr",
    fallbackLocale: false,
  });
  if (existing.docs[0]) {
    await seedOperations.update({
      collection: "uses-entries",
      id: existing.docs[0].id,
      data,
      overrideAccess: true,
      locale: "tr",
    });
    return;
  }
  await seedOperations.create({
    collection: "uses-entries",
    data,
    overrideAccess: true,
    locale: "tr",
  });
}

const categoryIds = new Map<string, number>();
const tagIds = new Map<string, number>();
const categoryNames = [...new Set(posts.map((post) => post.category))];
const tagNames = [...new Set(posts.flatMap((post) => post.tags))];
const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

for (const [index, label] of categoryNames.entries()) {
  const slug = slugify(label);
  categoryIds.set(
    label,
    Number(
      await upsertBySlug("categories", slug, { label, slug, order: index + 1 }),
    ),
  );
}

for (const label of tagNames) {
  const slug = slugify(label);
  tagIds.set(label, Number(await upsertBySlug("tags", slug, { label, slug })));
}

const capabilityValues = {
  AI: "ai",
  Automation: "automation",
  "Web Products": "web-products",
  "Digital Systems": "digital-systems",
  "Yapay zekâ": "ai",
  Otomasyon: "automation",
  "Web ürünleri": "web-products",
  "Dijital sistemler": "digital-systems",
} as const;

for (const project of projects) {
  await upsertBySlug("projects", project.slug, {
    title: project.title,
    slug: project.slug,
    shortSummary: project.summary,
    longSummary: project.longSummary,
    projectStage: project.stage,
    role: project.role,
    problem: lexicalText(project.problem),
    solution: lexicalText(project.solution),
    context: project.overview[0]
      ? lexicalText(project.overview[0].paragraphs.join("\n\n"))
      : undefined,
    technicalArchitecture: project.technical[0]
      ? lexicalText(project.technical[0].paragraphs.join("\n\n"))
      : undefined,
    lessons: project.technical[1]
      ? lexicalText(project.technical[1].paragraphs.join("\n\n"))
      : undefined,
    evidence: project.evidence,
    capabilities: project.capabilities
      .map(
        (capability) =>
          capabilityValues[capability as keyof typeof capabilityValues],
      )
      .filter(Boolean),
    stack: project.stack.map((technology) => ({ technology })),
    privateRepository: project.privateRepository,
    featured: project.featured,
    displayOrder: project.order,
    visualTreatment: project.theme,
    readyLocales: ["tr"],
    missingItems: project.missing.map((item) => ({ item })),
    _status: "published",
  });
}

const contentTypeValues = {
  Article: "article",
  Essay: "essay",
  Tutorial: "tutorial",
  "Case Study": "case-study",
  "Personal Note": "personal-note",
  "Build Log": "build-log",
  Makale: "article",
  Deneme: "essay",
  Rehber: "tutorial",
  "Vaka Çalışması": "case-study",
  "Kişisel Not": "personal-note",
  "Geliştirme Günlüğü": "build-log",
} as const;

for (const post of posts) {
  await upsertBySlug("posts", post.slug, {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    body: lexicalPostBody(post),
    contentType: contentTypeValues[post.contentType],
    category: categoryIds.get(post.category)!,
    tags: post.tags.map((tag) => tagIds.get(tag)!).filter(Boolean),
    readingMinutes: post.readingMinutes,
    commentsEnabled: true,
    readyLocales: ["tr"],
    _status: "draft",
  });
}

for (const [index, service] of services.entries()) {
  await upsertBySlug("services", service.slug, {
    name: service.title,
    slug: service.slug,
    summary: service.summary,
    entryKind: "service",
    readyLocales: ["tr"],
    enabled: true,
    order: index + 1,
  });
}

for (const [index, engagement] of engagements.entries()) {
  await upsertBySlug("services", engagement.slug, {
    name: engagement.title,
    slug: engagement.slug,
    summary: engagement.for,
    deliverables: engagement.outcomes.map((item) => ({ item })),
    entryKind: "engagement-model",
    readyLocales: ["tr"],
    enabled: true,
    order: 100 + index,
  });
}

const knownUses = [
  ["Arch Linux", "operating-systems"],
  ["Linux infrastructure", "operating-systems"],
  ["VS Code", "editor"],
  ["Neovim / NVChad", "editor"],
  ["Next.js", "development"],
  ["TypeScript", "development"],
  ["React", "development"],
  ["Tailwind CSS", "development"],
  ["Node.js", "development"],
  ["PostgreSQL", "development"],
  ["Supabase", "development"],
  ["Docker", "development"],
  ["GitHub Actions", "development"],
  ["Codex", "ai-tools"],
] as const;

for (const [index, [label, category]] of knownUses.entries()) {
  await upsertUse(label, {
    label,
    category,
    readyLocales: ["tr"],
    enabled: true,
    order: index + 1,
  });
}

await payload.updateGlobal({
  slug: "site-settings",
  overrideAccess: true,
  data: {
    siteTitle: "Ilyas Dal",
    positioning: "Ürün Odaklı Full-Stack Geliştirici",
    specialization: "Yapay zekâ, otomasyon, web ürünleri ve dijital sistemler",
    description:
      "Gerçek problemler etrafında çalışan dijital ürünler geliştiriyorum: yapay zekâ destekli ürünlerden iş otomasyonuna, full-stack platformlardan altyapıya.",
    availability: "Seçili freelance projeler için müsait.",
    contactPrompt:
      "Çözülmeye değer bir problemin mi var? Henüz neyin çalışmadığını anlat.",
    contactEmailDisplay: "ilyasdal@proton.me",
    privacyContact: "ilyasdal@proton.me",
  },
});

await payload.updateGlobal({
  slug: "navigation-settings",
  overrideAccess: true,
  data: {
    primary: [
      { route: "projects", label: "Projeler", enabled: true },
      { route: "services", label: "Hizmetler", enabled: true },
      { route: "writing", label: "Yazılar", enabled: true },
      { route: "about", label: "Hakkımda", enabled: true },
      { route: "contact", label: "İletişim", enabled: true },
    ],
    secondary: [
      { route: "now", label: "Şimdi", enabled: true },
      { route: "resume", label: "Özgeçmiş", enabled: true },
      { route: "uses", label: "Kullandıklarım", enabled: true },
      { route: "stackon", label: "StackON", enabled: true },
      { route: "privacy", label: "Gizlilik", enabled: true },
      { route: "comment-policy", label: "Yorum ilkeleri", enabled: true },
    ],
  },
});

payload.logger.info(
  "CMS seed complete. Projects are published; all writing entries remain drafts for editorial review.",
);
process.exit(0);
