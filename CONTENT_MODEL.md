# Content Model

## Editorial contract

Localized fields use English and Turkish-ready storage, English defaults, and fallback disabled for public translated requests. Shared slugs remain stable across locales. Draft-capable editorial collections use Payload versions, autosave, and scheduled publishing.

## Collections

### Users

Email, password authentication, name, and role (`admin`). All operations require an authenticated administrator; bootstrap occurs through Payload's first-user flow, never seed credentials.

### Projects

Localized title, short summary, long summary, problem, context, research, solution, product decisions, design decisions, technical architecture, challenges, lessons, future plans, and SEO fields; shared slug; one `projectStage` enum; optional verified start/completion dates; role; controlled capabilities; stack list; structured evidence; optional related posts/services; optional public repository/live URLs; private repository flag without a stored private remote URL; featured flag; display order; visual treatment; ready locales; gallery; optional cover; drafts/versions/scheduled publish.

Overview and technical-deep-dive fields render in one semantic document. The overview contains stage, problem, role, constraints, key decisions, evidence, and current state; ordered deep-dive sections follow through semantic anchors. Empty optional sections are omitted. Mentora must use `in-development`; the single initial numeric evidence item belongs only to QR Menu and states that it was used across 84 restaurants.

### Posts

Localized title, excerpt, rich body, and SEO; shared slug; ready locales; one category; many tags; controlled content type; cover; system-owned first-published timestamp; optional substantive-updated date; computed reading time; optional relations to projects/services; comments enabled flag; Payload `_status` as the single draft/published authority; versions and scheduling. Archived content is unpublished in v1 rather than creating a second state machine.

### Categories and Tags

Shared slug, localized label/description, and ordering. Categories are single-select on posts; tags are many-to-many.

### Comments

Post relationship, display name, sanitized plain-text body, locale, status (`pending`, `approved`, `rejected`, `spam`), created date, and optional keyed non-reversible abuse hash. Public API returns only approved display data. Mutation occurs through a dedicated submission endpoint; collection mutation requires admin.

### Media

Localized alt text, caption, credit/source where applicable, upload metadata, focal point, and responsive derivatives. Files live on a persistent volume; database stores metadata and paths.

### Services

Localized name, summary, detail, structured ideal-for and deliverable lists, entry kind (`service` or `engagement-model`), related projects, ready locales, order, and enabled state. No public price field.

### Experience entries

Localized title, organization, summary; optional verified dates/location; entry type; order; public flag. Unknown dates remain absent.

### Now updates

Localized building, learning, reading, manually entered city, availability, last-updated date, and active state.

### Uses entries

Localized label/description, category, URL when verified, order, and enabled state. Unknown hardware is omitted.

## Globals

### Site settings

Localized site title, positioning, descriptions, availability, contact prompt, contact email display, privacy contact, verified profile URLs, Calendly URL, résumé asset references, default SEO, and conservatively verified organization data. Empty external values hide their controls.

### Navigation settings

Localized labels and ordered internal links for primary/secondary navigation. External actions reference site settings instead of duplicating URLs.

## Rich-text blocks

Lexical paragraphs, headings, lists, quotations, safe links, and inline formatting plus structured Image, Code, Mermaid, YouTube, X, LinkedIn, Callout, and Divider blocks. Images reference Media as the authoritative alt/caption source. Code is escaped text with validated labels/highlights. Mermaid is bounded, strict, and carries a prose description. Embeds store provider-specific identifiers—not HTML or server-fetched arbitrary URLs.

## Seed policy

Known projects receive production-shaped, conservative copy. Missing dates, links, visuals, logos, and metrics remain null and are listed in `CONTENT_CHECKLIST.md`. Draft writing topics are seeded as drafts only.
