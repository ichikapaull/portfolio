# ADR 0006: Ephemeral contact delivery through Resend

Status: Accepted

Validate inquiries server-side, verify fixed-action/hostname Turnstile, apply honeypot and rate limiting, then email through Resend. The configured site sender is used in `from`; the visitor is `replyTo`; destination comes from `CONTACT_TO_EMAIL`. Public attachments are deferred from v1 because request parsers can buffer malicious bodies before application size checks.

Submissions are never inserted into Payload/PostgreSQL, browser persistence, analytics properties, or application logs. “Non-persistent” applies to this application; Resend and the destination mailbox necessarily process and may retain the email as described on the privacy page. Resend was chosen for maintained Node support, reply-to support, and idempotent delivery.
