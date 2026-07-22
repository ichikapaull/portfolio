# ADR 0005: Optional self-hosted Umami

Status: Accepted

Use a self-hosted Umami instance configured through public environment variables. Send a small allowlisted event vocabulary without form values, comment text, search terms, query/hash values, exact location, or user identifiers. Respect Do Not Track, never call `identify`, exclude admin/preview/health routes, load after window load plus idle, and fail silently when absent.

No session replay or advertising analytics is introduced. Initial Umami credentials must be changed before exposure, retention is finite, and the privacy page describes actual session/cookie and transient network processing rather than making a blanket “no cookies” promise.
