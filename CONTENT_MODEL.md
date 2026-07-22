# Content Model

## Editorial contract

Localized fields use English and Turkish-ready storage, English defaults, and fallback disabled for public translated requests. Shared slugs remain stable across locales. Draft-capable editorial collections use Payload versions, autosave, and scheduled publishing.

## Collections

### Users

Email, password authentication, name, and role (`admin`). All operations require an authenticated administrator; bootstrap occurs through Payload's first-user flow, never seed credentials.

### Projects

Localized title, short summary, long summary, problem, context, research, solution, product decisions, design decisions, technical architecture, challenges, results, lessons, future plans, and SEO fields; shared slug; status; optional start/completion dates; ongoing state; role; stack list; optional repository/live URLs; private repository flag; featured flag; display order; visual theme; gallery; optional cover; drafts/versions/scheduled publish.

Overview and technical deep-dive fields render in one semantic document. The UI may offer jump controls but cannot conceal meaningful content in inaccessible tabs.

### Posts

Localized title, excerpt, rich body, SEO, and cover alt; shared slug; one category; many tags; content type; cover; published/updated/scheduled dates; computed/manual reading time; draft/published/archived/scheduled editorial state; drafts/versions/scheduling.

### Categories and Tags

Shared slug, localized label/description, and ordering. Categories are single-select on posts; tags are many-to-many.

### Comments

Post relationship, display name, sanitized plain-text body, locale, status (`pending`, `approved`, `rejected`, `spam`), created date, and optional keyed non-reversible abuse hash. Public API returns only approved display data. Mutation occurs through a dedicated submission endpoint; collection mutation requires admin.

### Media

Localized alt text, caption, credit/source where applicable, upload metadata, focal point, and responsive derivatives. Files live on a persistent volume; database stores metadata and paths.

### Services

Localized name, summary, detail, ideal-for, deliverables, engagement model flag, order, and enabled state. No public price field.

### Experience entries

Localized title, organization, summary; optional verified dates/location; entry type; order; public flag. Unknown dates remain absent.

### Now updates

Localized building, learning, reading, manually entered city, availability, last-updated date, and active state.

### Uses entries

Localized label/description, category, URL when verified, order, and enabled state. Unknown hardware is omitted.

## Globals

### Site settings

Localized site title, positioning, descriptions, availability, contact prompt, contact email display, privacy contact, profile URLs, Calendly URL, résumé asset references, default SEO, and organization data. Empty external values hide their controls.

### Navigation settings

Localized labels and ordered internal links for primary/secondary navigation. External actions reference site settings instead of duplicating URLs.

## Rich-text blocks

Lexical paragraphs, headings, lists, quotations, links, and inline formatting plus structured Image, Code, Mermaid, YouTube, X, LinkedIn, Callout, and Divider blocks. Embeds store provider-specific identifiers or allowlisted canonical URLs—not HTML.

## Seed policy

Known projects receive production-shaped, conservative copy. Missing dates, links, visuals, logos, and metrics remain null and are listed in `CONTENT_CHECKLIST.md`. Draft writing topics are seeded as drafts only.
