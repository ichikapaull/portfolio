# Implementation Report

## Product summary

This repository now contains Ilyas Dal's English-first personal portfolio, freelance acquisition site, case-study platform, publication, and Payload-backed content workspace. The public narrative positions Ilyas as a product-minded full-stack developer working across AI, automation, web products, and digital systems. Mentora receives flagship treatment, while the QR Menu System's supplied 84-restaurant fact provides the only numeric proof point.

The release is production-shaped but deliberately launch-gated: unknown links, dates, screenshots, résumé files, metrics, and service credentials are absent or visibly unavailable instead of being invented. `CONTENT_CHECKLIST.md` is the launch-content source of truth.

## Architecture summary

- Next.js App Router with React Server Components as the default rendering boundary.
- Locale-prefixed public routes with English enabled and Turkish structurally prepared but disabled.
- Payload CMS and PostgreSQL in the same long-running application, with explicit migrations and a separate scheduled-jobs worker target.
- Repository seed content for deterministic development/testing and a `CONTENT_SOURCE=cms` production mode for editor-controlled projects, writing, services, Now, Uses, navigation, and site settings.
- Small client islands for navigation, theme, command search, forms, comments, long-form reading tools, analytics, motion, and the optional Three.js enhancement.
- Multi-stage standalone Docker delivery for Coolify, persistent editorial media, and an internal PostgreSQL service.

Detailed decisions live in `docs/adr/` and `TECHNICAL_ARCHITECTURE.md`.

## Technology choices

- Next.js `16.2.11`, React `19.2.8`, TypeScript strict mode, Tailwind CSS 4.
- Payload `3.86.0`, PostgreSQL 17, Lexical rich text, Sharp responsive image processing.
- Motion-free CSS animation for the default critical experience; React Three Fiber is a dynamically loaded, default-disabled enhancement.
- Zod, React Hook Form, Cloudflare Turnstile, Resend, and self-hosted Umami integration points.
- Vitest for focused domain/security tests and Playwright with axe-core for critical flows and accessibility checks.

Next.js `16.2.11` is the smallest security patch above the requested `16.2.10`; ADR 0011 records the evidence and decision.

## Design-system summary

The visual system uses warm paper and deep graphite themes, ink-forward editorial typography, restrained oxidized-orange signals, fine rules, asymmetric composition, tactile noise, and project-specific palettes. The hero's “problem to system” diagram has a static SVG-first experience, finite typographic sequencing, reduced-motion behavior, and an optional dynamically imported Three.js layer. Custom interactions preserve native scrolling, pointer semantics, touch behavior, and readable mobile layouts.

## Implemented pages

- Home, About, Projects, individual project case studies, Services.
- Writing index and individual long-form publication pages.
- Contact, Resume, Now, Uses, StackON.
- Privacy and Comment Policy.
- Locale-aware root handling, custom 404, route error boundary, and global error boundary.
- Protected Payload admin and CMS API routes.

Project case studies expose overview and technical-deep-dive sections in the same semantic document. Writing supports filters, shareable query parameters, table of contents, reading progress, anchors, code, Mermaid, safe click-to-load embeds, previous/next navigation, sharing, and moderated comments.

## CMS collections

Payload defines Users, Posts, Projects, Categories, Tags, Comments, Media, Services, Experience Entries, Now Updates, and Uses Entries. Site Settings and Navigation Settings are globals. Projects and posts support versions, drafts, localization-ready fields, preview URLs, SEO fields, structured content, editorial states, and publish scheduling. Public queries use typed mappers, explicit depth/limits, locale-readiness filters, short caching, and draft-preview bypass only after administrator authentication.

## Content workflow

The guarded, idempotent seed command requires `ALLOW_CMS_SEED=true`. It publishes honest project records and known structured content while leaving every sample writing entry in draft. Administrators edit and publish through Payload. Preview mode re-authenticates the current administrator, validates locale/path allowlists, bypasses public caches, and adds noindex behavior.

## Comment workflow

Anonymous comments request only a display name and body. The server streams a bounded request body, validates Zod rules, rejects the honeypot, verifies Turnstile action/hostname/freshness, applies per-client and endpoint-wide rate limits, sanitizes text, stores only a non-reversible abuse digest, and creates a `pending` Payload record. Public access returns approved comments only; approval clears the abuse digest. Administrator access controls all moderation transitions.

## Contact workflow

The progressive contact form validates the required brief and optional details, attachment metadata, honeypot, Turnstile, and rate limits. The server sends with Resend using the visitor address only as `replyTo`, then discards the inquiry and attachment buffer. Contact data is not stored in Payload, PostgreSQL, browser storage, logs, or analytics. Calendly remains an optional explicit, lazy-loaded action.

## Internationalization architecture

Public URLs use `/en/...` and are ready for `/tr/...`. `ENABLED_LOCALES=en` prevents incomplete Turkish routes from being exposed. Locale negotiation considers a valid saved preference and accepted languages, then falls back to English. CMS fields are English/Turkish-localized while slugs remain shared. Canonicals, sitemap entries, locale availability, and future `hreflang` output are restricted to content that is actually available; no fallback English page is indexed as Turkish.

## SEO implementation

Every public route has route-specific metadata, canonical URLs, Open Graph/X metadata, semantic headings, and intentional internal links. Project and Article structured data, Person/Organization/WebSite context, breadcrumbs, sitemap, robots rules, and typographic Open Graph fallbacks are implemented. Drafts, preview, admin/API areas, filtered writing results, disabled locales, and incomplete Now/Resume states are noindexed as appropriate. No ratings, reviews, awards, clients, or unsupported claims are emitted.

## Accessibility work

- Semantic landmarks, skip link, logical headings, labels, live regions, and visible focus states.
- Keyboard-operable desktop/mobile navigation, dialog focus trap, Escape behavior, command palette, safe embeds, Mermaid viewport, and terminal easter egg.
- Reduced-motion fallbacks, finite hero motion, no hover-only primary interactions, and native scrolling.
- Responsive verification at 320, 360, 390, 430, 768, 1024, and 1440 pixels with no page-level horizontal overflow.
- Automated axe checks report no detected violations on the homepage, flagship case study, publication page, and contact page.

## Performance work

- Server Components, short CMS caches, dynamic non-critical islands, responsive images, optimized fonts, delayed analytics, click-to-load embeds, and default-disabled Three.js.
- Standalone build preparation copies static/public assets and platform-specific Sharp binaries missed by Turbopack's trace.
- Enforced budgets: shared framework/application shell `129.9 kB` gzip against `140 kB`; public critical CSS `13 kB` gzip against `35 kB`.
- The optional Three/R3F chunks total `227.6 kB` gzip and therefore remain disabled by default; the budget script rejects enabling them without an explicit reviewed override.

Local Lighthouse production audits before the final security pass measured:

| Route                | Performance | Accessibility | Best Practices | SEO |
| -------------------- | ----------: | ------------: | -------------: | --: |
| `/en`                |          97 |           100 |            100 | 100 |
| Seed writing preview |          98 |           100 |            100 |  66 |

The preview's SEO score is intentionally reduced by noindex. Lighthouse must be repeated on the real domain after third-party scripts and production infrastructure are configured.

## Security work

- Strict Payload role/access boundaries and an explicit, temporary first-admin bootstrap gate.
- Streaming request-size limits, Zod validation, sanitization, MIME/size checks, safe error responses, honeypots, bounded rate limiters, trusted-proxy parsing, and production Turnstile verification.
- CSP, frame restrictions, content-type protection, referrer policy, permissions policy, noindex headers, safe rich-text blocks, and provider allowlists with no arbitrary HTML/iframes.
- Secrets remain environment-only; `.env.example` contains names and non-secret guidance.
- `npm audit --omit=dev` reports five moderate findings in Payload's nested `drizzle-kit` migration tooling through deprecated `@esbuild-kit` packages. There is no upstream fix, no high/critical finding, and the vulnerable development-server behavior is not exposed by the production runner. ADR 0011 records the exception and upgrade trigger.

## Deployment work

- Multi-stage Dockerfile with development, builder, non-root standalone runner, and non-root Payload jobs worker targets.
- Local PostgreSQL 17 Compose service bound to `127.0.0.1` and persistent development volumes.
- Coolify topology, environment variables, ingress body limit, TLS/domain setup, protected admin bootstrap, migrations, worker lifecycle, media mounting, backup, restore, and operational checks documented in `DEPLOYMENT.md`.
- `/api/health/live` and `/api/health/ready` endpoints; readiness verifies PostgreSQL in CMS mode.
- GitHub Actions runs frozen install, generated-artifact verification, lint, formatting, type-check, unit tests, production build, bundle budgets, Playwright, and artifact upload on failure.

## Test coverage

Focused unit tests cover locale routing, content honesty guards, rate-limit/proxy behavior, Turnstile-related security helpers, and bounded request-body parsing. Playwright covers homepage positioning, navigation, theme persistence, command palette, case-study document structure, writing filters/search parameters, form validation, locale routing, 404, axe accessibility scans, required responsive widths, mobile navigation, 320-pixel overflow, and reduced motion.

Final automated result: 4 unit files / 12 tests passed; 16 Playwright tests passed across desktop and mobile Chromium.

## Known limitations

- Production launch still depends on the real domain, profile URLs, project media/links/dates, résumé PDFs, approved writing, current Now data, and external service credentials listed in `CONTENT_CHECKLIST.md`.
- The in-memory abuse limiter supports one web replica. Horizontal scaling requires a shared atomic limiter.
- The optional Three.js enhancement is implemented but disabled because its current isolated payload exceeds the conservative enablement budget.
- CMS caches use short time-based revalidation; webhook/tag invalidation can be added when editorial frequency warrants it.
- Restore instructions are documented but require a production backup target and an operator-run restore drill.
- Lighthouse results are local and must be repeated after production DNS, media, Turnstile, Calendly, and Umami are configured.

## Deferred features

Full Turkish content/interface, newsletter, RSS, Lab, Ask Ilyas, external search service, Sentry, large-scale object media storage, visual regression testing, project mockup generation, and a public build-in-public feed remain on `ROADMAP.md` and are not shipped in version one.

## Commands executed

The final validation included:

```bash
npm ci
npm run payload:generate
npm run format
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run test:budgets
npm run test:e2e
npm audit --omit=dev
npm run db:migrate
ALLOW_CMS_SEED=true npm run db:seed
docker build --target runner --tag ilyas-portfolio:validation .
```

The migrated PostgreSQL database and idempotent seed completed successfully. The final Docker image started successfully, `/api/health/live` returned `{"status":"ok"}`, and `/en` returned a successful response before the disposable validation container was removed.

## Final build status

- Formatting: passed.
- Lint: passed with zero warnings.
- Type checking: passed.
- Unit tests: 12/12 passed.
- Production build and standalone preparation: passed.
- Bundle budgets: passed with Three.js disabled.
- Playwright critical, responsive, reduced-motion, and axe flows: 16/16 passed.
- PostgreSQL migrations and guarded seed: passed.
- Coolify-equivalent runner image build and smoke test: passed.
- Known critical/high security issues: none after the final rate-limit boundary and protected global-bucket fix.

## Final unresolved TODOs

All unresolved real-world content, account, asset, secret, infrastructure, and launch-review requirements are centralized in `CONTENT_CHECKLIST.md`. No missing value is presented publicly as a real claim.

The final visual re-review measured the light-theme signal button at approximately 4.36:1, just below the WCAG AA 4.5:1 normal-text threshold. Development was stopped at the user's request before that palette adjustment; treat it as a known high-priority pre-release item.
