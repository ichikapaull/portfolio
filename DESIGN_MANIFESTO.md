# Design Manifesto

## The idea: an annotated working surface

The site should feel like Ilyas has opened a carefully organized working surface: paper, graphite, annotations, system maps, and outcomes. It is editorial rather than magazine-themed, technical without pretending code is decoration, and cinematic through pacing rather than spectacle.

Visitors first meet a decisive statement, then a living diagram that turns inputs into a useful system. As they move, the visual language becomes evidence: project decisions, constraints, architecture, and lessons. The central motif is a **signal path**—thin ruled lines, numbered annotations, state markers, and a signal-orange outcome.

## Visual identity

- Light: warm paper, near-black ink, graphite surface, oxidized signal orange, and restrained petrol blue.
- Dark: deep charcoal, warm bone text, lifted graphite, a slightly softened orange, and cool steel annotations.
- Texture: subtle paper grain and rules implemented in CSS/SVG; never noisy enough to reduce text clarity.
- Shape: squared editorial frames and soft interactive controls, mostly 6–16px radii. Not every section is a card.
- Typography: Newsreader for a few display moments, Manrope for interface and reading, IBM Plex Mono for metadata. Load only necessary weights through `next/font` and verify Turkish glyphs.
- Imagery: repository-owned diagrams, type compositions, and honest missing-media frames. Never fabricate product screens.

## Composition

- Grid: four columns on small screens, eight on tablets, and twelve on desktop, with fluid 16–64px page margins and 12–24px gutters.
- Rhythm: major sections use a fluid 72–144px interval; reading copy stays near 62–70 characters and annotations near 24–34 characters.
- Modes: statement + annotation, evidence/system map, and quiet reading. Content selects the mode; layouts never alternate mechanically.
- Large statements are countered with narrow technical annotations.
- Sections connect through a persistent ruled grid and progressive numbering, not isolated component islands.
- Mentora temporarily changes the atmosphere toward chalk, notebook rules, and an education-specific amber/blue system.
- Project layouts alternate by their actual story: system diagram, architecture section, outcome proof, or company narrative.
- Writing pages become quieter: comfortable measure, generous line height, stable contents navigation, and exceptional code overflow behavior.

## Interaction

- Text transitions use masks/reflow rather than a typewriter.
- The hero diagram reacts subtly to pointer intent and scroll, while its SVG fallback remains a complete composition.
- Link underlines behave like drawn annotations; buttons compress on activation; high-value desktop CTAs can move magnetically within a few pixels.
- Page and menu transitions use opacity, clipping, and surface movement. They are short, interruptible, and absent under reduced motion.
- The native cursor remains authoritative. A contextual companion cursor may only appear for fine pointers and cannot obscure focus or target states.

State feedback uses 80–120ms, links and small changes 140–180ms, menu surfaces 180–240ms, and rare narrative reveals no longer than 320ms. Global page transitions, the companion cursor, and magnetic controls remain deferred until the static baseline passes performance and accessibility review.

## Hero storyboard

The signal path has four legible states: **Problem → Signals and constraints → Decisions and system → Useful outcome**. Inputs are graphite, decisions use ink/petrol, and only the outcome uses signal orange. The server-rendered SVG is the finished v1 experience. A canvas may later overlay it without carrying essential meaning or changing layout.

Mobile places the statement and actions first, then renders a vertical four-stage path. Reduced motion, coarse pointers, data saving, narrow layouts, WebGL failure, or a disabled feature flag always keep the SVG.

## Restraint rules

- No dominant purple, generic mesh gradients, neon orbs, glass-card fields, arbitrary bento grids, chrome objects, AI brains, particle galaxies, or fake dashboards.
- No scroll hijacking, auto-playing carousels, sound, perpetual motion, hover-only facts, or hidden core navigation.
- Animation is removed before copy, readability, input latency, or layout stability is compromised.
