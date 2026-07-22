# ADR 0007: Coolify long-running containers

Status: Accepted

Deploy the Next.js standalone server as a non-root multi-stage Node LTS image in Coolify alongside internal-only PostgreSQL, a single Payload jobs runner based on the same immutable image, and optional resource-isolated Umami services. Run reviewed schema migrations once with an advisory/deployment lock and a pre-migration backup, not from web/worker replicas.

Protect initial admin bootstrap and ongoing `/admin`/CMS API access with an independent ingress identity gate. Use bounded health endpoints, resource limits, restart/drain policies, secrets managed by Coolify, and a mounted persistent media volume. Back up PostgreSQL and media independently to encrypted off-host storage and test coordinated restore. Automatic production deployment is not encoded in GitHub Actions.
