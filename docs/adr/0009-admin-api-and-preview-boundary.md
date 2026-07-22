# ADR 0009: Admin, CMS API, and preview boundary

Status: Accepted

Payload admin and generic CMS APIs are operational surfaces, not public application APIs. Place `/admin` and the CMS API prefix behind an independent Coolify/Traefik identity gate or allowlist, especially during first-user bootstrap. Public application handlers remain narrow Next routes; media delivery is an explicit exception governed by Media read access.

Public, preview, and maintenance data paths are separate. Public Local API calls enforce access and publication/locale readiness. Preview re-authenticates an active Payload administrator on every draft read and uses short-lived secure draft mode with internal redirects, no-store, and noindex. Only maintenance and tightly audited server submissions may override access.

Consequences: production ingress needs an identity gate, exact CSRF/CORS origins, and a documented first-admin ceremony. Preview possession alone never grants draft access, and generic CMS querying is not a public search/content API.
