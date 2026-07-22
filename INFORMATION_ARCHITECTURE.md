# Information Architecture

## Narrative model

The experience follows one continuous question: **Can Ilyas understand this problem and carry it to a working system?**

Home answers in sequence: positioning → working range → approach → Mentora → selected work → verified proof → services → writing → StackON → personal invitation.

## Locale routes

The canonical route shape is `/{locale}/…`. English is initially the only enabled locale. `/` resolves saved preference, accepted languages, and enabled locale configuration before redirecting to `/en`. Disabled or unavailable locales never render fallback content under an indexable locale URL.

```text
/
├── /en
│   ├── /projects
│   │   └── /[slug]
│   ├── /services
│   ├── /writing
│   │   └── /[slug]
│   ├── /about
│   ├── /resume
│   ├── /now
│   ├── /uses
│   ├── /stackon
│   ├── /contact
│   ├── /privacy
│   └── /comment-policy
├── /admin
├── /api
├── /sitemap.xml
└── /robots.txt
```

Future `/tr` routes share project/post slugs. Switches appear only when the exact translation is available.

## Navigation

Primary: Home, Work, Services, Writing, About, Now, Contact.

Secondary menu/palette: Resume, Uses, StackON, privacy and policy, theme, locale when more than one locale is enabled, email, and configured external profiles.

On mobile, use a familiar top-bar menu with a full-height dialog and reachable close/action areas. No horizontal swipe or persistent bottom navigation.

## Content relationships

- Projects have one primary theme and many stack items and media assets.
- Posts have one category, one content type, many tags, optional cover media, comments, and previous/next relationships by publication date.
- Comments belong to one post and are public only after approval.
- Services are ordered CMS entries; the three engagement models are highlighted service-group content.
- Site and navigation settings are singleton globals.
- Now and Uses are ordered records to support editing without redeployment.

## Search and discovery

- `/writing` uses shareable query parameters: `q`, `category`, `type`, `tag`, `year`, and `read`.
- `/projects` supports a restrained status/theme or capability filter only when enough published content exists.
- `/api/search` returns minimal public fields from currently published projects and posts for the command palette; it never returns draft bodies or admin data.
- At larger content volumes, the endpoint can move from bounded Payload queries to a search index without changing UI semantics.
