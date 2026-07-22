# Technical Architecture

## Runtime

- Next.js 16.2.10 App Router in standalone Node.js output.
- React Server Components and server-side Payload Local API reads by default.
- Payload CMS with `@payloadcms/db-postgres`, PostgreSQL, Lexical, Sharp image derivatives, localized fields, access control, versions, drafts, and scheduled publishing.
- One web container and one lightweight Payload jobs worker in production; PostgreSQL and Umami are separate Coolify services.
- Node.js 24 LTS production base unless a verified package constraint requires Node.js 22 LTS.

## Boundaries

```text
Browser
  ├─ server-rendered locale pages ── Next.js RSC ── Payload Local API ── PostgreSQL
  ├─ public interactions ─────────── route handlers ─ validation/security ─┬─ Resend
  │                                                                        └─ Comments
  ├─ optional analytics ──────────── self-hosted Umami
  └─ lazy enhancements ───────────── motion / 3D / Calendly / embeds

Payload admin ─ authenticated administrator ─ strict collection/global access
Payload worker ─ jobs runner ─ scheduled publish queue
Media uploads ─ Payload metadata + persistent filesystem volume
```

The frontend repository seed is an availability fallback for development and CMS outages; Payload remains the editorial source of truth once populated. Queries are centralized so fallback and CMS results share a typed view model.

## Security architecture

- CSP nonces/strict directives where compatible with Next.js, with provider sources enabled only when configured.
- Frame ancestors denied for public/admin except documented embed needs; referrer and permissions policies are restrictive.
- Server-only environment access, Zod schemas, normalized plain text, bounded strings/arrays, MIME and signature-aware attachment validation, and safe errors.
- Turnstile verification, honeypots, and a replaceable rate-limit interface. Single-instance deployments use bounded in-memory limiting; multi-instance production must configure shared Redis-compatible storage before scaling horizontally.
- Preview uses an authenticated, time-bounded mechanism and draft reads never flow through public endpoints.

## Internationalization

All URLs include locale. `ENABLED_LOCALES` is parsed against `en,tr`, defaults to `en`, and cannot expose unsupported values. Middleware/root routing consults a locale cookie and `Accept-Language`. Public Payload reads set `fallbackLocale: false`; unavailable translation routes are `notFound()`. Metadata, canonical, sitemap, and `hreflang` derive only from actual enabled content.

## Performance budget

| Resource | Route budget (compressed) | Rule |
| --- | ---: | --- |
| Shared first-load client JS | 110 kB | Navigation, theme, palette, minimal analytics only |
| Home-only 3D chunk | 160 kB | Lazy after content/idle; desktop fine pointer; no reduced motion |
| Other route-specific JS | 45 kB | Interactive feature only; prefer server rendering |
| Critical CSS | 35 kB | Tokenized and route-pruned |
| Above-fold images | 180 kB each | Correct sizes, AVIF/WebP, dimensions reserved |
| Font transfer | 180 kB total | Subsets and minimal weights |
| Third-party critical requests | 0 | Analytics, embeds, and Calendly are deferred |

Core targets: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at the 75th percentile on representative mobile hardware. An effect that breaks the budget is simplified or removed.

## Resilience

- Health endpoint separates process liveness from database readiness.
- Public content has explicit unavailable/empty states and never exposes stack traces.
- Contact data exists only during the request; attachments remain in memory and are discarded after Resend completes.
- Analytics, Calendly, 3D, embeds, comments, and CMS editorial enhancements fail independently of core reading/navigation.

## Quality strategy

ESLint, strict `tsc --noEmit`, production build, focused component tests where warranted, Playwright critical journeys, `@axe-core/playwright`, responsive overflow checks, and Lighthouse production audits. CI uses lockfile installs and does not deploy.
