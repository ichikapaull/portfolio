# ADR 0008: Repository assets plus persistent editorial media

Status: Accepted

Keep curated brand diagrams and approved project assets under `public`. Store Payload editorial uploads on a non-executable mounted persistent volume with bounded responsive Sharp derivatives; PostgreSQL stores only metadata and paths. Disable remote URL paste, accept exact raster signatures only, reject SVG, strip metadata, cap bytes/pixels/dimensions, generate collision-safe filenames, and serve with `nosniff`.

This allows publishing without an application rebuild while keeping identity assets versioned. The volume needs independent daily backup and a restore drill. Large-scale growth may move editorial media behind an S3-compatible adapter without changing document relationships.
