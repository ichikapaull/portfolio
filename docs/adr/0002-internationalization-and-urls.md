# ADR 0002: Locale-prefixed URLs and enabled locale gate

Status: Accepted

Use `/{locale}` URLs, English default content, shared slugs, and an `ENABLED_LOCALES` gate initially set to `en`. Root routing considers an explicit cookie, then accepted language, then English. Payload stores English/Turkish-ready localized fields but public queries disable fallback for translated pages.

This keeps canonicals and future `hreflang` unambiguous and prevents English fallback from being indexed under `/tr`. The language control renders only when multiple locales and the equivalent resource exist.
