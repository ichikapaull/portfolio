# ADR 0001: Payload CMS with PostgreSQL

Status: Accepted

Use Payload integrated into the Next.js application with the PostgreSQL adapter. Projects, posts, taxonomy, services, experience, now, uses, comments, users, and media are collections; singleton site/navigation configuration uses globals. Editorial collections use versions, drafts, and scheduling.

This provides one deployable codebase, typed local queries, an authenticated admin, structured content, preview, and migration support. Repository seed data is a transparent fallback/bootstrap layer, not a second editorial system.

Consequences: production requires PostgreSQL, migrations, an admin bootstrap step, and a jobs runner. Public access rules must always constrain draft-capable collections to published documents.
