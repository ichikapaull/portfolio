# Project Plan

## Outcome

A production-ready, self-hostable digital presence that combines Ilyas Dal's personal brand, case-study portfolio, freelance acquisition funnel, and technical publication without overstating evidence.

## Product principles

1. Prove capability through clear decisions and work, not superlatives.
2. Lead visitors from a difficult problem to evidence, approach, services, ideas, and a low-friction conversation.
3. Give Mentora greater editorial and visual weight than any other project while being explicit that it is in development.
4. Treat writing as a core product surface with strong reading ergonomics and structured publishing.
5. Make every enhancement resilient: content and navigation work without 3D, motion, analytics, embeds, or Calendly.

Three journeys govern page actions: hiring visitors move from work to About/Resume and contact; freelance prospects move from services to relevant evidence and inquiry; readers move from writing to related work and then About/contact. Every major page has one primary next action and one quiet alternate.

## Delivery phases

### 1. Foundation and specification

- Durable agent rules and product, design, content, IA, and technical specifications.
- ADRs for the irreversible or operationally important decisions.
- Honest source-of-truth content inventory.

### 2. Platform

- Next.js 16.2.11 security patch, Payload CMS, PostgreSQL, strict TypeScript, Tailwind, linting, formatting, and tests.
- Locale-aware routing with English enabled and Turkish structurally prepared.
- Payload collections, globals, access control, drafts, versions, scheduling, media, migrations, and seed workflow.

### 3. Experience

- Editorial design tokens, typography, shell, responsive navigation, theme system, command palette, and local terminal easter egg.
- Home narrative, flagship treatment, project index/case studies, services, writing, about, resume, now, uses, StackON, contact, privacy, policy, 404, and errors.
- Purposeful lightweight hero system visual, fallbacks, reduced-motion variants, and restrained interaction details.

### 4. Workflows

- Writing search/filter URLs, long-form renderer, contents navigation, code affordances, Mermaid, safe embeds, adjacent publications, and comments.
- Contact email delivery with non-persistence, Turnstile, validation, rate limiting, honeypot, and lazy Calendly.
- Optional self-hosted Umami events without sensitive properties.

### 5. Operations and quality

- Docker/Coolify, local Compose, persistent media, jobs worker, health checks, migrations, backup/restore, and environment documentation.
- CI, Playwright critical paths, accessibility checks, lint, strict type check, and production build.
- Independent audits, prioritized remediation, final review, implementation report, and content checklist.

## Definition of done

- Build, lint, typecheck, and required automated tests pass.
- Critical routes render at 320, 360, 390, 430, 768, 1024, and 1440 CSS pixels without page overflow, and reflow at 400% zoom/320 CSS-pixel equivalent.
- Keyboard, reduced-motion, focus, form error, menu, palette, and long-form reading flows are verified.
- Public CMS access cannot expose drafts or moderation/admin data.
- No unverified fact is rendered as a claim and all missing real inputs are centralized.
- Deployment and restoration steps are reproducible from repository documentation.
