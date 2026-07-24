export type Locale = "en" | "tr";

export type ProjectStage =
  | "in-development"
  | "ongoing"
  | "completed"
  | "paused"
  | "company"
  | "unspecified";

export type ProjectSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type MediaAsset = {
  url: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  longSummary: string;
  stage: ProjectStage;
  stageLabel: string;
  role: string;
  problem: string;
  solution: string;
  capabilities: string[];
  stack: string[];
  theme: "graphite" | "mentora" | "stackon" | "signal" | "steel" | "vault";
  featured: boolean;
  order: number;
  privateRepository?: boolean;
  repositoryUrl?: string;
  liveUrl?: string;
  cover?: MediaAsset;
  gallery?: MediaAsset[];
  evidence?: { value: string; label: string; context: string }[];
  overview: ProjectSection[];
  technical: ProjectSection[];
  missing: string[];
};

export type PostBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; id: string; text: string }
  | { type: "quote"; text: string }
  | { type: "callout"; title: string; text: string }
  | { type: "code"; code: string; language: string; filename?: string }
  | { type: "mermaid"; source: string; title: string; description: string }
  | {
      type: "embed";
      provider: "youtube" | "x" | "linkedin";
      resourceId: string;
      title: string;
      description?: string;
    }
  | {
      type: "media";
      url: string;
      alt: string;
      caption?: string;
      width: number;
      height: number;
    }
  | { type: "divider"; label?: string };

export type PostStatus = "seed" | "draft" | "published";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  contentType:
    | "Article"
    | "Essay"
    | "Tutorial"
    | "Case Study"
    | "Personal Note"
    | "Build Log"
    | "Makale"
    | "Deneme"
    | "Rehber"
    | "Vaka Çalışması"
    | "Kişisel Not"
    | "Geliştirme Günlüğü";
  category: string;
  tags: string[];
  readingMinutes: number;
  status: PostStatus;
  statusLabel: string;
  publishedAt?: string;
  updatedAt?: string;
  commentsEnabled?: boolean;
  sourceId?: number;
  blocks: PostBlock[];
};

export type PublicComment = {
  id: number;
  displayName: string;
  body: string;
  createdAt: string;
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
};

export type Engagement = {
  slug: string;
  title: string;
  for: string;
  outcomes: string[];
};
