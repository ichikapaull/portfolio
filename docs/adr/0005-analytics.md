# ADR 0005: Optional self-hosted Umami

Status: Accepted

Use a self-hosted Umami instance configured through public environment variables. Send a small allowlisted event vocabulary without form values, comment text, exact location, or user identifiers. Load analytics after interactive and fail silently when absent.

No session replay or advertising analytics is introduced. The privacy page must describe the deployed Umami cookie/session configuration rather than make a blanket “no cookies” promise.
