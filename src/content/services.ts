import type { Engagement, Service } from "@/types/content";

export const services: Service[] = [
  {
    slug: "ai-saas",
    title: "AI-powered SaaS development",
    summary:
      "AI-assisted products built around a real workflow, clear boundaries, and a maintainable full-stack system.",
  },
  {
    slug: "automation",
    title: "Business process automation",
    summary:
      "Focused automation for repetitive operations, integrations, internal tools, and handoffs that should not stay manual.",
  },
  {
    slug: "ai-integrations",
    title: "AI integrations",
    summary:
      "Provider-flexible AI capabilities added where they improve an existing product or decision process.",
  },
  {
    slug: "custom-web",
    title: "Custom web applications",
    summary:
      "Product-oriented web software across frontend, backend, data, identity, administration, and deployment.",
  },
  {
    slug: "saas-mvp",
    title: "SaaS MVP development",
    summary:
      "A validated idea reduced to the smallest useful product loop, then built for real learning rather than a disposable demo.",
  },
  {
    slug: "landing-pages",
    title: "Landing pages",
    summary:
      "Clear, fast marketing surfaces shaped around the offer, evidence, and the action a visitor should take.",
  },
  {
    slug: "admin-dashboards",
    title: "Admin panels and dashboards",
    summary:
      "Operational interfaces that make state, decisions, and responsibility understandable.",
  },
  {
    slug: "api-backend",
    title: "API and backend development",
    summary:
      "Typed services, data models, integrations, background work, access control, and practical observability.",
  },
  {
    slug: "modernization",
    title: "Existing system modernization",
    summary:
      "Incremental work to improve maintainability, performance, security, and user experience without pretending a rewrite is always the answer.",
  },
  {
    slug: "devops",
    title: "DevOps and deployment",
    summary:
      "Containerized delivery, CI, Linux infrastructure, migrations, backups, and an operating model that fits the product.",
  },
  {
    slug: "consulting",
    title: "Technical consulting",
    summary:
      "Direct technical and product judgment for teams that need to make a difficult system smaller and clearer.",
  },
];

export const engagements: Engagement[] = [
  {
    slug: "automation-sprint",
    title: "Automation Sprint",
    for: "A focused workflow, integration, or internal-efficiency problem with a clear operational owner.",
    outcomes: [
      "Workflow and constraint map",
      "A working automation or integration",
      "Handover and operating notes",
    ],
  },
  {
    slug: "saas-mvp-build",
    title: "SaaS MVP Build",
    for: "A founder or small team with a validated problem and a product loop worth testing in software.",
    outcomes: [
      "Scope and product decisions",
      "Full-stack MVP implementation",
      "Deployment and next-learning plan",
    ],
  },
  {
    slug: "custom-product-partnership",
    title: "Custom Product Partnership",
    for: "A larger or evolving platform that needs sustained product, application, and infrastructure work.",
    outcomes: [
      "Shared technical direction",
      "Iterative product delivery",
      "Maintainable systems and operational continuity",
    ],
  },
];
