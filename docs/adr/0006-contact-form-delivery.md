# ADR 0006: Ephemeral contact delivery through Resend

Status: Accepted

Validate inquiries server-side, verify Turnstile, apply honeypot and rate limiting, validate a small optional in-memory attachment, then email through Resend. The configured site sender is used in `from`; the visitor is `replyTo`; destination comes from `CONTACT_TO_EMAIL`.

Submissions and attachments are never inserted into Payload/PostgreSQL, browser persistence, analytics properties, or application logs. Data is released after the request. Resend was chosen for maintained Node support and straightforward attachment/reply-to APIs.
