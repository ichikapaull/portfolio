# Deployment

## Production topology

Deploy through Coolify as four independently managed services:

1. **Web** — build the repository `Dockerfile` with target `runner`; expose port `3000`; mount a persistent volume at `/app/media`.
2. **Payload jobs worker** — build the same `Dockerfile` with target `worker`; do not expose a port; run exactly one replica with `npm run jobs`.
3. **PostgreSQL 17** — internal network only, with its own persistent volume and tested backups.
4. **Umami** — optional, separately isolated self-hosted analytics services. The portfolio remains functional when they are absent.

The web container is non-root, uses Next standalone output, and reports process liveness at `/api/health/live`. Configure Coolify's readiness check against `/api/health/ready`; it verifies PostgreSQL only when `CONTENT_SOURCE=cms`.

## Required runtime variables

Copy the names from `.env.example` into Coolify's secret/environment manager. Do not upload a populated `.env` file.

- `NODE_ENV=production`
- `CONTENT_SOURCE=cms`
- `SITE_URL=https://your-domain.example`
- `SITE_INDEXING=disabled` for pre-launch/staging; change to `enabled` only after canonical-domain and content review.
- `PAYLOAD_PUBLIC_SERVER_URL=https://your-domain.example`
- `DATABASE_URL` — internal PostgreSQL URL; never expose the database publicly.
- `PAYLOAD_SECRET` — at least 32 cryptographically random characters.
- `MEDIA_DIR=/app/media`
- `ENABLED_LOCALES=en`
- `ABUSE_HASH_SECRET` — random HMAC secret, independently rotatable.
- `TRUSTED_PROXY_HOPS` — normally `1` behind Coolify's proxy; verify before launch.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (build and runtime), `TURNSTILE_SECRET_KEY`, and `TURNSTILE_ALLOWED_HOSTNAMES`.
- `ALLOW_FIRST_ADMIN_BOOTSTRAP=false` normally. Temporarily set it to `true` only while creating the first administrator behind the identity gate, then return it to `false` and redeploy.
- `CONTACT_TO_EMAIL=ilyasdal@proton.me`, `CONTACT_FROM_EMAIL`, and `RESEND_API_KEY`.

The `NEXT_PUBLIC_*` variables are embedded in browser bundles and must be supplied as Coolify build arguments as well as runtime variables when enabled:

- `NEXT_PUBLIC_ENABLE_THREE=false` initially; enable only after the performance budget passes with the real deployment.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `NEXT_PUBLIC_CALENDLY_URL`
- `NEXT_PUBLIC_UMAMI_SCRIPT_URL`
- `NEXT_PUBLIC_UMAMI_WEBSITE_ID`
- Verified GitHub, LinkedIn, and Upwork URLs when supplied.

## First deployment

1. Create PostgreSQL and record its internal connection URL.
2. Create the persistent `/app/media` volume before starting the web container.
3. Configure all required variables and the production domain.
4. Build the immutable web and worker images, but keep the worker stopped.
5. Take a baseline database backup, then run a one-shot container from the `worker` target with `npm run db:migrate`. Only one migration process may run.
6. Start the web container and verify both health endpoints over the internal route.
7. Protect `/admin` and `/cms-api` with an independent Coolify/ingress identity policy before public DNS is enabled.
8. Temporarily set `ALLOW_FIRST_ADMIN_BOOTSTRAP=true`, visit `/admin` through that gate, and create the first administrator. The application permits unauthenticated user creation only while this flag is enabled and the users collection is empty. Immediately set the flag back to `false` and redeploy.
9. If desired, run the idempotent bootstrap once using `ALLOW_CMS_SEED=true npm run db:seed`; verify the target database first. Projects become published and English-ready, but every writing entry remains a draft requiring editorial review.
10. Start one jobs worker and confirm scheduled publication logs without exposing the worker to ingress.
11. Point DNS to Coolify, enable managed TLS, and verify HTTPS redirects, canonical URLs, Turnstile hostname checks, Resend sender verification, CSP, and robots output.

## Migrations and scheduled publishing

Generated migrations live in `src/migrations` and are registered explicitly in Payload's PostgreSQL adapter. Never rely on development schema push in production. Before each deployment:

1. Review the migration diff and down migration.
2. Back up PostgreSQL.
3. Stop or drain writers when the schema change is not backward compatible.
4. Run `npm run db:migrate` once using the new immutable image.
5. Deploy web and worker replicas only after migration success.

The single jobs worker polls Payload's jobs queue every minute. Monitor restarts and job failures. Do not run multiple workers until jobs have been reviewed for concurrency and idempotency.

## Media storage, backup, and restore

Editorial uploads live on the `/app/media` persistent volume; metadata and relationships live in PostgreSQL. Repository-curated brand/project assets stay under `public`. Never store large binary media in PostgreSQL.

Back up PostgreSQL and the media volume on the same schedule to encrypted off-host storage. Keep retention tiers appropriate to the publishing cadence. A valid restore requires both parts from a coordinated recovery point:

1. Stop web and worker writes.
2. Restore PostgreSQL into an isolated database.
3. Restore `/app/media` into an isolated volume.
4. run migration status against the restored pair.
5. verify representative project/post/media relationships and admin authentication.
6. switch services only after checks pass.

Perform a documented restore drill at least quarterly and before materially changing storage.

## Contact, comments, and external services

- Contact payloads are validated, sent to Resend with the visitor address as `replyTo`, and discarded after the request. They are not written to Payload, storage, analytics, or application logs.
- Anonymous comments require Turnstile, honeypot and rate-limit checks and enter Payload as `pending`; only `approved` comments are readable publicly.
- The in-memory limiter is valid only for a single web replica. Before horizontal scaling, replace it with a shared atomic store and update ADR 0004.
- Configure the public ingress to discard visitor-supplied forwarding headers and create its own `X-Forwarded-For` chain. `TRUSTED_PROXY_HOPS` counts trusted entries from the right; use `0` only for a direct deployment where forwarding headers are intentionally ignored.
- Attach a Traefik/Coolify buffering middleware to the public web router with `maxRequestBodyBytes=16384`. The application independently streams and enforces 16,000-byte contact and 12,000-byte comment limits, but the ingress ceiling prevents oversized bodies from reaching Next.js.
- Calendly loads only after explicit interaction. Umami loads after window load/idle and is optional. No sensitive form or comment values may enter analytics.

## Operational checks

- Verify `/robots.txt`, `/sitemap.xml`, canonical URLs, Open Graph images, and noindex headers on `/admin`, `/cms-api`, drafts, filtered writing URLs, and disabled locale pages.
- Verify CSP against configured Turnstile, Calendly, Umami, YouTube, X, and LinkedIn providers before enforcing any new source.
- Confirm the media volume remains writable by UID/GID `1001` and is not publicly listable.
- Review `npm audit --omit=dev`; ADR 0011 records the current upstream-only Payload migration-tool exception.
- Sentry is intentionally deferred. Use Coolify container logs and health alerts without logging request bodies or secrets; revisit structured error aggregation in the roadmap.
