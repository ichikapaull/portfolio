import type { Post } from "@/types/content";

export const posts: Post[] = [
  {
    slug: "infrastructure-changes-how-you-build-products",
    title: "Infrastructure changes the questions you ask",
    excerpt:
      "Knowing what happens below the interface changes the way you scope features, diagnose risk, and decide what a product can responsibly promise.",
    contentType: "Essay",
    category: "DevOps and Infrastructure",
    tags: ["Infrastructure", "Product Development", "Software Engineering"],
    readingMinutes: 6,
    status: "seed",
    statusLabel: "Editorial seed",
    blocks: [
      {
        type: "paragraph",
        text: "A product can look simple at the surface while depending on a surprisingly complicated chain underneath it: browsers, networks, application code, queues, databases, storage, third-party services, containers, and the machines that keep all of it running. Learning infrastructure does not mean every developer should become a full-time systems administrator. It means understanding enough of that chain to ask better questions before a feature becomes an incident.",
      },
      {
        type: "paragraph",
        text: "That perspective has changed how I build. A form is no longer only a set of fields and a success message. It is also a trust boundary, a data-retention decision, an abuse surface, an external delivery dependency, and an operational promise. An uploaded image is not only a component prop. It has an encoding cost, dimensions, metadata, storage lifecycle, cache behavior, and a backup story.",
      },
      {
        type: "heading",
        id: "features-have-operating-costs",
        text: "Features have operating costs",
      },
      {
        type: "paragraph",
        text: "Product work often begins with a sentence that sounds harmless: “Let people attach a file,” “show the latest data,” or “publish this automatically.” Infrastructure knowledge makes the hidden verbs visible. Where is the file buffered? Who can retrieve it? What happens when a ten-megabyte limit is checked only after thirty megabytes have already entered memory? Which instance knows that a scheduled publication changed? What will the reader see if the database is unavailable but the shell still works?",
      },
      {
        type: "callout",
        title: "A useful rule",
        text: "A feature is not complete when its happy path renders. It is complete when its limits, failure behavior, ownership, and recovery path are understandable.",
      },
      {
        type: "paragraph",
        text: "These are not reasons to avoid features. They are reasons to shape them. A public attachment field may be removed from an early contact form because it adds more risk than user value. A sophisticated animation may become a static SVG because the static version communicates the idea faster. A content fallback may be rejected because it could accidentally republish something an editor deliberately withdrew.",
      },
      {
        type: "heading",
        id: "reliability-is-product-design",
        text: "Reliability is product design",
      },
      {
        type: "paragraph",
        text: "People experience infrastructure decisions as product behavior. They experience a database pool as waiting, a cache invalidation mistake as stale truth, an oversized client bundle as hesitation, and a failed third-party script as a broken page. The boundary between product and operations is mostly an organizational convenience; the user receives one system.",
      },
      {
        type: "quote",
        text: "The user does not care which layer failed. They care whether the system kept its promise.",
      },
      {
        type: "paragraph",
        text: "This changes prioritization. I would rather make the core reading and navigation path complete without JavaScript before adding a canvas effect. I would rather keep the email address visible when a bot challenge fails than make the contact funnel entirely dependent on the challenge. I would rather publish an explicit unavailable state than silently serve stale editorial data from another source.",
      },
      {
        type: "heading",
        id: "boundaries-make-change-cheaper",
        text: "Boundaries make change cheaper",
      },
      {
        type: "paragraph",
        text: "Good infrastructure is not a pile of platforms. It is a set of boundaries with clear responsibilities. The public content query should not be able to become a preview query because a boolean changed. A comment endpoint should not accept the same fields an administrator can edit. A model provider should not own the learning domain. A web container should not race its worker to run schema migrations.",
      },
      {
        type: "code",
        language: "typescript",
        filename: "public-content.ts",
        code: "const publicQuery = {\n  overrideAccess: false,\n  draft: false,\n  fallbackLocale: false,\n  depth: 1,\n} as const",
      },
      {
        type: "paragraph",
        text: "A small, boring boundary like this can carry more architectural value than a broad abstraction. It gives the team a place to enforce publication status, locale readiness, field selection, and query limits once. Pages, search, sitemap, metadata, and structured data can then share the same definition of public truth.",
      },
      {
        type: "mermaid",
        title: "From request to useful response",
        description:
          "A request passes through validation and an explicit public data boundary before it reaches content storage, then returns a bounded public response.",
        source:
          "flowchart LR\n  A[Request] --> B[Validate context]\n  B --> C[Public data boundary]\n  C --> D[(Content storage)]\n  D --> E[Bounded response]",
      },
      {
        type: "heading",
        id: "systems-thinking-without-overbuilding",
        text: "Systems thinking without overbuilding",
      },
      {
        type: "paragraph",
        text: "There is an obvious trap: once you see every hidden dependency, it becomes tempting to solve all future scale on day one. That is not the goal. Systems thinking should make a product smaller and clearer, not heavier. A single-instance rate limiter can be an honest choice when the architecture explicitly says it cannot scale horizontally until a shared store exists. Local persistent media can be correct when backups and a migration path are real. A static search endpoint can be enough until content volume proves otherwise.",
      },
      {
        type: "paragraph",
        text: "The useful question is not “What would the most sophisticated architecture look like?” It is “What is the smallest architecture that keeps this promise honestly, and what evidence would tell us to change it?”",
      },
      {
        type: "heading",
        id: "questions-i-now-ask",
        text: "Questions I now ask earlier",
      },
      {
        type: "paragraph",
        text: "Before building, I want to know what must remain available, what information is sensitive, which actor owns a decision, how the system fails, and what state is authoritative. I want to know whether a scheduled task needs a worker, whether a media volume is backed up with the database it relates to, and whether an elegant client interaction can remain an enhancement instead of becoming a dependency.",
      },
      {
        type: "paragraph",
        text: "Those questions are not separate from design. They are how the design becomes believable. Infrastructure knowledge changes the questions you ask, and better questions are often the first step toward more useful software.",
      },
    ],
  },
  {
    slug: "building-mentora-before-the-first-school",
    title: "Building Mentora: product decisions before the first school",
    excerpt:
      "Why the first useful questions are about school workflows, responsibility, and boundaries—not model capability.",
    contentType: "Build Log",
    category: "Building Products",
    tags: ["Mentora", "Product Development", "AI"],
    readingMinutes: 7,
    status: "draft",
    statusLabel: "Draft",
    blocks: [],
  },
  {
    slug: "where-ai-automation-creates-real-value",
    title: "Where AI automation creates real value for small businesses",
    excerpt:
      "A practical lens for finding repetitive work worth changing without forcing AI into every workflow.",
    contentType: "Article",
    category: "Automation",
    tags: ["AI", "Automation", "Small Business"],
    readingMinutes: 6,
    status: "draft",
    statusLabel: "Draft",
    blocks: [],
  },
  {
    slug: "what-side-projects-actually-teach",
    title: "What building side projects actually teaches you",
    excerpt:
      "The product, systems, and judgment lessons that do not appear in a framework tutorial.",
    contentType: "Essay",
    category: "Entrepreneurship",
    tags: ["Side Projects", "Learning", "Products"],
    readingMinutes: 5,
    status: "draft",
    statusLabel: "Draft",
    blocks: [],
  },
  {
    slug: "a-practical-approach-to-shipping-an-mvp",
    title: "A practical approach to shipping an MVP",
    excerpt:
      "How to reduce a product to the smallest useful learning loop without making it disposable.",
    contentType: "Tutorial",
    category: "Building Products",
    tags: ["MVP", "Product Development"],
    readingMinutes: 8,
    status: "draft",
    statusLabel: "Draft",
    blocks: [],
  },
];

export const visiblePosts = posts.filter((post) => post.status !== "draft");
export const draftPosts = posts.filter((post) => post.status === "draft");

export function getVisiblePost(slug: string) {
  return visiblePosts.find((post) => post.slug === slug);
}
