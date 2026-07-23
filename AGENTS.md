# Portfolio Engineering Guide

## Purpose

Build and maintain Ilyas Dal's production portfolio, publication, and freelance website. Every change should reinforce three qualities: problem solver, capable, and knowledgeable.

## Non-negotiable product rules

- The public positioning is **Product-Minded Full-Stack Developer**, specializing in **AI, Automation, Web Products, and Digital Systems**.
- Present Ilyas as a developer, entrepreneur, and remote product builder. Never describe him as Istanbul-based.
- Mentora is the flagship and must be described as in development until verified otherwise.
- Use English production content. Keep Turkish technically ready but disabled until real translations exist.
- Do not add a portrait, fake screenshot, fake logo, testimonial, client, award, date, URL, employer, education, certification, or metric.
- The only verified product metric is: the QR menu system was used across 84 restaurants.
- Missing facts and assets belong in `CONTENT_CHECKLIST.md`; hide or label unavailable UI honestly.
- Email is the primary contact method. Never add WhatsApp, public pricing, a newsletter, RSS, Lab navigation, or an AI assistant in v1.

## Engineering rules

- Next.js 16.2.11 App Router (security patch from the requested 16.2.10; see ADR 0011), strict TypeScript, React Server Components by default, npm, Payload CMS, PostgreSQL, and Tailwind CSS.
- Keep client boundaries small and justified by interaction. Prefer semantic HTML, server data, progressive enhancement, Zod validation, typed queries, and centralized configuration.
- Payload public reads expose only published content. Only administrators can mutate content, users, media, settings, or moderation state.
- Contact submissions are validated, Turnstile-checked, rate-limited, emailed, and discarded. Never persist or log their values or attachments.
- Comments collect display name and body only, strip markup, pass Turnstile/honeypot/rate limits, and remain pending until approved.
- Rich content uses structured blocks. Never accept arbitrary HTML, iframe markup, embed domains, URLs, or commands.
- Secrets stay in environment variables. Keep `.env.example` non-secret. Preserve user work and Git history.

## Design rules

- Use the warm paper/ink/graphite/signal-orange identity in both independently designed themes.
- Favor editorial composition, precise spacing, restrained texture, and project-specific atmospheres. Avoid dominant purple, generic gradients, glass-card grids, fake dashboards, decorative code, and template-like shadcn styling.
- Motion must clarify hierarchy or story. Respect reduced motion and touch input. Never hijack scrolling.
- Three.js is optional enhancement only: dynamically loaded, non-critical, desktop/fine-pointer focused, with an intentional static fallback.
- Mobile is a first-class composition. No primary hover or swipe dependency and no page overflow at 320px.

## Quality gates

- Target WCAG 2.2 AA: keyboard operation, landmarks, skip link, focus visibility, dialog focus management, meaningful labels, 200% zoom, reduced motion, and adequate contrast.
- Maintain unique metadata, canonical URLs, safe locale indexing, structured data, sitemap, robots rules, and draft/admin/preview exclusion.
- Prioritize performance over spectacle. Monitor fonts, client JavaScript, 3D, embeds, images, Payload queries, and third-party scripts.
- Before each commit: review the diff, remove debug code and unused imports, check for secrets and invented claims, then run relevant lint, type, test, and build commands.
- Use Conventional Commits and keep commits scoped by implementation phase.
