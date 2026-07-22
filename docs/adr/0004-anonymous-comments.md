# ADR 0004: Anonymous moderated comments

Status: Accepted

Comments require display name and plain-text body only. A dedicated server endpoint applies honeypot, fixed-action/hostname Turnstile checks, length/content validation, trusted-proxy rate limiting, sanitation, and a versioned HMAC abuse digest before resolving a public/ready post and creating a server-owned pending record. Only approved comments and a minimal display projection are public.

Raw IP values and request bodies are never intentionally logged, returned, or persisted. Digests and non-approved comments have documented short retention. Admins moderate in Payload. Links, markup, control characters, and HTML are rejected to keep the small anonymous surface manageable.
