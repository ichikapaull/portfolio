# ADR 0007: Coolify long-running containers

Status: Accepted

Deploy the Next.js standalone server as a multi-stage Node LTS image in Coolify alongside PostgreSQL, a Payload jobs runner based on the same image, and optional Umami services. Run schema migrations as an explicit pre-deploy/release action, not from every web replica.

Use health endpoints, restart policies, secrets managed by Coolify, and a mounted persistent media volume. Automatic repository-driven production deployment is not encoded in GitHub Actions.
