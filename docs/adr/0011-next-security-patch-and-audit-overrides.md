# ADR 0011: Next security patch and transitive audit overrides

Status: Accepted

The requested baseline was Next.js 16.2.10. The registry advisory report on 2026-07-23 identified multiple high-severity issues fixed in 16.2.11, including Proxy authorization bypass, denial of service, and server-side request forgery classes. Use the exact 16.2.11 patch instead of knowingly shipping the vulnerable exact patch. Payload 3.86.0 officially accepts Next `>=16.2.6 <17`, so this is the smallest compatible runtime change.

Pin transitive DOMPurify 3.4.12, PostCSS 8.5.22, and Sharp 0.35.3 through npm overrides to remove their fixed advisories. Do not force-upgrade Payload's nested Drizzle Kit toolchain: the remaining five moderate findings have no available upstream fix and trace to an old esbuild development-server advisory in migration tooling, not the production web server. Keep migration tooling unavailable at public ingress, rerun `npm audit --omit=dev` during maintenance, and remove the exception when Payload publishes a compatible fix.
