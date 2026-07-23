# Technical Architecture

## Runtime

- Next.js 16.2.11 App Router in standalone Node.js output; ADR 0011 records the security-driven patch from the requested 16.2.10.
- React Server Components and server-side Payload Local API reads by default.
- Payload CMS with `@payloadcms/db-postgres`, PostgreSQL, Lexical, Sharp image derivatives, localized fields, access control, versions, drafts, and scheduled publishing.
- One web container and one lightweight Payload jobs worker in production; PostgreSQL and optional Umami are separate Coolify services.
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

Repository seed content is an explicit, idempotent development/bootstrap mode, never an automatic production outage fallback. An empty CMS result may be intentional and must not resurrect repository content. Production CMS failure renders a bounded honest unavailable state while preserving the shell.

Three server-only repositories are non-interchangeable:

- Public: `overrideAccess: false`, no user, `draft: false`, exact locale, `fallbackLocale: false`, public/readiness predicates, fixed field selection, and bounded depth/limit.
- Preview: re-authenticated Payload administrator on every read, `overrideAccess: false`, `draft: true`, no seed mode, no-store, and noindex.
- Maintenance/submission: narrow privileged operations for migrations, audited seed work, and server-owned pending comment creation after validation.

Direct Payload Local API reads outside these boundaries are prohibited. Public pages, metadata, search, sitemap, adjacency, and structured data use one `isPublicDocument(document, locale, now)` predicate.

## Security architecture

- Public and Payload-admin CSPs are separate. The public policy is introduced report-only, then enforced; provider sources are enabled only when configured. A nonce/dynamic-rendering tradeoff is measured before activation.
- Frame ancestors denied for public/admin except documented embed needs; referrer and permissions policies are restrictive.
- Server-only environment access, Zod schemas, normalized plain text, bounded strings/arrays, and safe errors.
- Turnstile verifies success, bounded token, fixed action, configured hostname, and age response with a short timeout. Honeypots and a replaceable limiter use trusted-proxy IP extraction, versioned HMAC keys, bounded TTL/cardinality, route buckets, and a global circuit breaker. Single-instance deployments may use memory; horizontal scaling requires shared storage.
- Preview is behind the independent admin gateway, uses an active Payload session plus a short-lived secure draft cookie, allowlists internal redirects, bypasses public caches, and emits no-store/noindex.
- Public attachments are deferred from v1 to avoid pre-validation multipart buffering and unsafe mailbox payloads.

## Internationalization

All URLs include locale. `ENABLED_LOCALES` is parsed against `en,tr`, defaults to `en`, and cannot expose unsupported values. Next 16 `proxy.ts` negotiates only `/` using a validated explicit cookie, q-weighted `Accept-Language`, then English. Explicit enabled-locale URLs are never renegotiated; an explicit but disabled locale redirects once to the equivalent English path. Public Payload reads set `fallbackLocale: false` and require `readyLocales`; unavailable translations are `notFound()`. Metadata, canonical, search, sitemap, adjacency, and reciprocal `hreflang` use the same readiness predicate.

## Performance budget

| Resource                                | Route budget (compressed) | Rule                                                                                          |
| --------------------------------------- | ------------------------: | --------------------------------------------------------------------------------------------- |
| Shared framework + application shell JS |                    140 kB | Includes the measured Next/React baseline plus navigation, theme, palette, and analytics gate |
| Home-only 3D chunk                      |               160 kB gzip | Full transitive chunk set; feature-flagged off by default                                     |
| Typical route-specific JS               |                     45 kB | Interactive feature only; prefer server rendering                                             |
| Contact/comment form route JS           |                     90 kB | Temporary ceiling for accessible client validation; server validation remains authoritative   |
| Critical CSS                            |                     35 kB | Tokenized and route-pruned                                                                    |
| Initially requested raster images       |              200 kB total | LCP target 120–150 kB; dimensions reserved                                                    |
| Font transfer                           |              180 kB total | Subsets and minimal weights                                                                   |
| Third-party critical requests           |                         0 | Analytics, embeds, and Calendly are deferred                                                  |

CI deterministically gates the shared shell and public CSS, reports directly detected Three/R3F chunks, and refuses to enable Three above its 160 kB admission limit. Route transfer and real Brotli totals are verified in the release Lighthouse/network audit because Turbopack does not emit a stable public route-chunk manifest. The initial measured Three/R3F build exceeds the gate, so `NEXT_PUBLIC_ENABLE_THREE=false` is the only supported v1 setting. Core lab targets are LCP ≤2.5s and CLS ≤0.1; interaction tasks caused by enhancements stay under 50ms. INP ≤200ms and 75th-percentile CWV are field goals and are never claimed from Lighthouse alone.

## Resilience

- Health endpoint separates process liveness from database readiness.
- Public content has explicit unavailable/empty states and never exposes stack traces.
- Contact data exists only during the application request. Resend and the destination mailbox necessarily process and may retain the delivered message.
- Analytics, Calendly, 3D, embeds, comments, and CMS editorial enhancements fail independently of core reading/navigation.

## Quality strategy

ESLint, strict `tsc --noEmit`, production build, focused component tests where warranted, Playwright critical journeys, `@axe-core/playwright`, responsive overflow checks, and Lighthouse production audits. CI uses lockfile installs and does not deploy.
