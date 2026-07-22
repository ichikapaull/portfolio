# ADR 0004: Anonymous moderated comments

Status: Accepted

Comments require display name and plain-text body only. A dedicated server endpoint applies honeypot, Turnstile, length/content validation, rate limiting, sanitation, and optional keyed abuse-data hashing before creating a pending record. Only approved comments are public.

Raw IP values are never returned or intentionally persisted. Admins moderate in Payload. Links and HTML are rejected/neutralized to keep the small anonymous surface manageable.
