import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "mentora",
    title: "Mentora",
    summary:
      "An AI-supported education platform designed around the work of students, teachers, schools, and administrators.",
    longSummary:
      "Mentora explores how assignments, explanations, visual question help, student conversations, teacher workflows, institution administration, and personalized learning can become one coherent product rather than a bundle of disconnected AI features.",
    stage: "in-development",
    stageLabel: "In development",
    role: "Founder, product designer, and full-stack developer",
    problem:
      "Education software often adds intelligence at the surface while leaving the real school workflow fragmented. Students, teachers, and administrators need different views of the same learning system—and every AI interaction needs context, boundaries, and a useful next step.",
    solution:
      "Design the platform from the workflow outward: connect learning tasks, assistance, teacher judgment, and institution operations through shared product primitives, then add AI only where it makes the work clearer or more personal.",
    capabilities: ["AI", "Web Products", "Digital Systems"],
    stack: [],
    theme: "mentora",
    featured: true,
    order: 1,
    overview: [
      {
        id: "product-frame",
        title: "The product frame",
        paragraphs: [
          "The hard part is not generating an answer. It is deciding what the student needs now, what the teacher should remain responsible for, and how the institution can manage the system without creating more work.",
          "Mentora is being shaped as a school product with several connected actors, not as a chatbot with an education skin.",
        ],
      },
      {
        id: "current-scope",
        title: "Current scope",
        paragraphs: [
          "The current product direction brings several school workflows into one deliberately connected system.",
        ],
        bullets: [
          "Assignments and topic explanations",
          "Visual question assistance and student conversations",
          "Teacher review and workflow support",
          "Institution administration",
          "Personalized learning paths with explicit human oversight",
        ],
      },
    ],
    technical: [
      {
        id: "system-boundaries",
        title: "System boundaries before model choice",
        paragraphs: [
          "The architecture begins with identity, school context, permissions, learning records, and auditable actions. Model providers are replaceable integrations behind those boundaries—not the center of the domain.",
          "That choice keeps product decisions legible when models, costs, or policies change.",
        ],
      },
      {
        id: "responsible-assistance",
        title: "Assistance with a visible handoff",
        paragraphs: [
          "AI output needs a clear relationship to the original task and an escalation path to teacher judgment. The experience is designed to explain, prompt, and support—not silently replace the people responsible for learning.",
        ],
      },
      {
        id: "next",
        title: "What comes next",
        paragraphs: [
          "The next milestones are product validation, narrowing the first institution workflow, and replacing the visual placeholders on this case study with approved product material.",
        ],
      },
    ],
    missing: [
      "Approved product screenshots",
      "Verified product dates",
      "Repository URL",
      "Live URL",
      "Validated outcome metrics",
    ],
  },
  {
    slug: "qr-menu-system",
    title: "QR Menu System",
    summary:
      "A practical restaurant menu system that moved from a repeatable operational problem into real use.",
    longSummary:
      "The system gave restaurants a straightforward way to maintain a digital menu that guests could reach from the table, while keeping day-to-day updates manageable.",
    stage: "unspecified",
    stageLabel: "Status not supplied",
    role: "Product and full-stack development",
    problem:
      "Printed menus age quickly. Prices, availability, and content change, but the update process is slow and operationally awkward.",
    solution:
      "Build a focused digital menu workflow around quick access, readable mobile presentation, and maintainable restaurant content.",
    capabilities: ["Web Products", "Digital Systems"],
    stack: [],
    theme: "signal",
    featured: true,
    order: 2,
    evidence: [
      {
        value: "84",
        label: "restaurants",
        context: "The QR menu system was used across 84 restaurants.",
      },
    ],
    overview: [
      {
        id: "proof",
        title: "Useful at operating scale",
        paragraphs: [
          "The most important result is concrete: the system was used across 84 restaurants. That number is presented as a verified usage fact, not as a claim about revenue, retention, or current activity.",
        ],
      },
    ],
    technical: [
      {
        id: "practical-system",
        title: "A practical system first",
        paragraphs: [
          "The product had to work on ordinary phones, load quickly at the table, and make content updates less difficult for the operator. Those constraints mattered more than adding feature breadth.",
        ],
      },
      {
        id: "lesson",
        title: "The lesson",
        paragraphs: [
          "A narrow product can still contain deep systems work: content structure, multi-tenant boundaries, deployment reliability, device constraints, and a user experience that has only seconds to make sense.",
        ],
      },
    ],
    missing: [
      "Product screenshots",
      "Current project status",
      "Technical stack details",
      "Verified dates",
      "Repository URL",
      "Live URL",
    ],
  },
  {
    slug: "stackon",
    title: "StackON",
    summary:
      "The software company I founded and operate for product development and selected client work.",
    longSummary:
      "StackON is the company context around my software and product-building work. It supports international freelance and product engagements without pretending there is a large team behind the name.",
    stage: "company",
    stageLabel: "Company",
    role: "Founder and developer",
    problem:
      "Product work sometimes needs a company surface for clear delivery, continuity, and collaboration.",
    solution:
      "Operate a focused software company connected directly to my personal practice and standards.",
    capabilities: ["Web Products", "Digital Systems", "Automation"],
    stack: [],
    theme: "stackon",
    featured: true,
    order: 3,
    overview: [
      {
        id: "relationship",
        title: "Directly connected",
        paragraphs: [
          "StackON is founded and operated by me. It is not presented as a separate large agency or used to hide who is doing the work.",
        ],
      },
    ],
    technical: [
      {
        id: "operating-model",
        title: "Operating model",
        paragraphs: [
          "Engagements are shaped around the problem: a focused automation, an MVP, or a longer custom product partnership.",
        ],
      },
    ],
    missing: [
      "Approved StackON brand assets",
      "Verified company URL",
      "Company history details",
    ],
  },
  {
    slug: "resumeup",
    title: "ResuMeUp",
    summary:
      "An AI-assisted résumé builder designed around ATS-aware editing and a guided creation workflow.",
    longSummary:
      "A product direction connecting a résumé wizard, structured editing, ATS feedback, and cover-letter assistance.",
    stage: "unspecified",
    stageLabel: "Status not supplied",
    role: "Full-stack product development",
    problem:
      "Résumé tools often separate content guidance, formatting, and ATS feedback into disconnected steps.",
    solution:
      "Bring guided creation, rich editing, scoring, and assistance into one product flow.",
    capabilities: ["AI", "Web Products"],
    stack: [
      "Next.js",
      "TypeScript",
      "Drizzle",
      "Neon",
      "Kinde",
      "TipTap",
      "OpenAI / Gemini",
    ],
    theme: "steel",
    featured: true,
    order: 4,
    overview: [
      {
        id: "flow",
        title: "One guided flow",
        paragraphs: [
          "The intended experience connects a résumé wizard, TipTap editing, ATS scoring, and cover-letter generation without making the model the product.",
        ],
      },
    ],
    technical: [
      {
        id: "stack",
        title: "Known architecture",
        paragraphs: [
          "The known stack uses Next.js and TypeScript with Drizzle and Neon for data, Kinde for identity, TipTap for editing, and provider-flexible AI integration.",
        ],
      },
    ],
    missing: [
      "Current status confirmation",
      "Screenshots",
      "Dates",
      "Repository URL",
      "Live URL",
      "Verified results",
    ],
  },
  {
    slug: "skillforge",
    title: "SkillForge",
    summary:
      "A learning management system built across a Node.js, MongoDB, and Vue stack.",
    longSummary:
      "A product exploration in organizing learning material, users, and progress through a full-stack learning system.",
    stage: "unspecified",
    stageLabel: "Status not supplied",
    role: "Full-stack development",
    problem:
      "Learning programs need a dependable structure for material, participation, and progression.",
    solution:
      "Create a focused learning management system across a JavaScript application stack.",
    capabilities: ["Web Products"],
    stack: ["Node.js", "MongoDB", "Vue"],
    theme: "graphite",
    featured: false,
    order: 5,
    overview: [
      {
        id: "scope",
        title: "Product scope",
        paragraphs: [
          "SkillForge is retained as evidence of working across frontend, backend, data modeling, and learning-product concerns.",
        ],
      },
    ],
    technical: [
      {
        id: "known-stack",
        title: "Known stack",
        paragraphs: [
          "Node.js, MongoDB, and Vue form the verified technical outline. Deeper implementation claims remain withheld until the source material is reviewed.",
        ],
      },
    ],
    missing: [
      "Detailed description",
      "Features",
      "Dates",
      "Screenshots",
      "Repository URL",
      "Live URL",
    ],
  },
  {
    slug: "sentora",
    title: "Sentora",
    summary:
      "A Linux server monitoring project with a SaaS-oriented product direction.",
    longSummary:
      "Sentora connects infrastructure visibility with the questions a maintainable monitoring product needs to answer.",
    stage: "unspecified",
    stageLabel: "Status not supplied",
    role: "Product and systems development",
    problem:
      "Server state is only useful when signals become understandable operational decisions.",
    solution:
      "Explore a monitoring product that makes Linux system signals useful to operators.",
    capabilities: ["Digital Systems", "Web Products"],
    stack: ["Linux"],
    theme: "steel",
    featured: false,
    order: 6,
    overview: [
      {
        id: "direction",
        title: "Direction",
        paragraphs: [
          "The project brings infrastructure knowledge into a product frame rather than treating metrics as a dashboard decoration.",
        ],
      },
    ],
    technical: [
      {
        id: "boundary",
        title: "Known boundary",
        paragraphs: [
          "Only the Linux monitoring and SaaS-oriented direction are currently verified. Architecture details remain intentionally provisional.",
        ],
      },
    ],
    missing: [
      "Feature scope",
      "Architecture",
      "Dates",
      "Screenshots",
      "Repository URL",
      "Live URL",
    ],
  },
  {
    slug: "taskmon-remotemetrics",
    title: "TaskMon / RemoteMetrics",
    summary:
      "A remote-work metrics product exploring how teams can make distributed work visible without reducing people to surveillance data.",
    longSummary:
      "The project-specific line is “Distance Works, Data Proves.” The broader product challenge is deciding which signals help a remote team and which merely create noise or intrusive oversight.",
    stage: "unspecified",
    stageLabel: "Status not supplied",
    role: "Product and full-stack development",
    problem:
      "Distributed teams need evidence of progress, but simplistic monitoring can damage trust and misrepresent work.",
    solution:
      "Explore useful, bounded remote-work signals around tasks and outcomes.",
    capabilities: ["Web Products", "Digital Systems"],
    stack: [],
    theme: "signal",
    featured: false,
    order: 7,
    overview: [
      {
        id: "principle",
        title: "Distance Works, Data Proves.",
        paragraphs: [
          "This is project-specific copy, not a slogan for the personal site. It frames a product tension between useful evidence and intrusive measurement.",
        ],
      },
    ],
    technical: [
      {
        id: "guardrail",
        title: "A product guardrail",
        paragraphs: [
          "Metrics should support a decision. Collecting data without a defined decision produces cost, mistrust, and misleading precision.",
        ],
      },
    ],
    missing: [
      "Final project name",
      "Current status",
      "Feature scope",
      "Stack",
      "Dates",
      "Screenshots",
      "URLs",
    ],
  },
  {
    slug: "vaultgate",
    title: "VaultGate",
    summary:
      "A secrets gateway project focused on making sensitive configuration access explicit and controllable.",
    longSummary:
      "VaultGate approaches secrets as a system boundary: identity, controlled retrieval, auditability, and safe application integration.",
    stage: "unspecified",
    stageLabel: "Status not supplied",
    role: "Systems and backend development",
    problem:
      "Secrets spread easily across environment files, pipelines, logs, and developer machines when access has no deliberate boundary.",
    solution:
      "Explore a gateway that centralizes controlled application access to secrets.",
    capabilities: ["Digital Systems", "Automation"],
    stack: [],
    theme: "vault",
    featured: false,
    order: 8,
    overview: [
      {
        id: "boundary",
        title: "A deliberate boundary",
        paragraphs: [
          "The product idea treats retrieval policy, identity, and auditability as the core—not a decorative vault interface.",
        ],
      },
    ],
    technical: [
      {
        id: "unknowns",
        title: "Open architecture questions",
        paragraphs: [
          "The public case study stays intentionally narrow until the threat model, key lifecycle, and implementation details can be verified.",
        ],
      },
    ],
    missing: [
      "Architecture details",
      "Threat model",
      "Dates",
      "Screenshots",
      "Repository URL",
      "Live URL",
    ],
  },
];

export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.order - b.order);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
