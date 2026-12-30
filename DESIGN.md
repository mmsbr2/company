---
name: MBC Studio
description: Poster-scaled, honest design and development studio; one grey sheet, near-black ink, one turmeric accent.
colors:
  ground: "#eeeeeb"
  ground-raised: "#fafaf8"
  ink: "#0d1424"
  ink-soft: "#2a2a28"
  muted: "#5c5c58"
  rule: "#d4d4cf"
  kunyit: "#ffb300"
  kunyit-hover: "#ffc233"
  kunyit-ink: "#3d2a00"
  night: "#0b1a3a"
  night-raised: "#142a57"
  night-rule: "#26396b"
  night-text: "#f3f5fa"
  night-muted: "#a9b3cc"
typography:
  display:
    fontFamily: "'Schibsted Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 8.4vw, 7.75rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "'Schibsted Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6.4vw, 5.75rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.045em"
  title:
    fontFamily: "'Schibsted Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.2vw, 1.75rem)"
    fontWeight: 650
    letterSpacing: "-0.03em"
  body:
    fontFamily: "'Schibsted Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'ss01'"
  small:
    fontFamily: "'Schibsted Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "'Schibsted Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 650
    letterSpacing: "0.08em"
rounded:
  focus: "4px"
  panel: "1.25rem"
  sheet: "clamp(1rem, 1.6vw, 1.5rem)"
  pill: "999px"
spacing:
  sheet-inset: "clamp(0.375rem, 0.8vw, 0.75rem)"
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  grid-gap: "clamp(1rem, 2vw, 1.75rem)"
  section: "clamp(5rem, 11vw, 9rem)"
components:
  button-primary:
    backgroundColor: "{colors.kunyit}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.4rem 0 1.6rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.kunyit-hover}"
  button-round:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground-raised}"
    rounded: "{rounded.pill}"
    size: "3.5rem"
  button-round-hover:
    backgroundColor: "{colors.kunyit}"
    textColor: "{colors.ink}"
  nav-pill:
    backgroundColor: "{colors.ground-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.3rem 0.3rem 1.1rem"
  nav-pill-night:
    backgroundColor: "{colors.night-raised}"
    textColor: "{colors.night-text}"
  field-card:
    backgroundColor: "{colors.kunyit}"
    textColor: "{colors.ink}"
    padding: "clamp(1.4rem, 2.5vw, 2rem)"
  chip-night:
    textColor: "{colors.night-text}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.85rem"
  photo-tile:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground-raised}"
---

# Design System: MBC Studio

## Overview

**Creative North Star: "The Turmeric Poster"**

One light grey sheet, rounded and inset from a near-black page, carries the whole story; a dark night ground closes it. Type does the shouting: Schibsted Grotesk at heavy weight, tight tracking and sub-1 line height, set at poster scale and allowed to fill half a viewport. Everything else stays quiet so that a single turmeric accent (kunyit) can own whole fields rather than decorate edges.

Density is low and rhythmic: generous section spacing, hairline rules dividing lists, and short notes set on the same row as a heading instead of labels above it. Depth is almost absent; the sheet edge, the dark close and the floating nav pill are the only layers. A giant, barely visible "MBC STUDIO" wordmark sits behind the opening and the close.

Form follows three registers: the sheet is softly rounded, interactive controls are full pills or circles, and content fields (the kunyit cards, photo tiles) are hard-cornered rectangles.

**Key Characteristics:**
- Neutral grey sheet on a near-black page, dark night section as the close.
- One accent, kunyit, used as solid fields (cards, primary pill), never as tint or gradient.
- Heavy, tight Schibsted Grotesk display at poster scale; regular Schibsted Grotesk body.
- Hairline rules and 2px ink top-rules structure content instead of boxes.
- Pill and circle controls; square-cornered fields.
- Giant faint "MBC STUDIO" wordmark behind the opening and the close.

## Colors

A white sheet with navy-black ink and a deep navy close, plus one saturated turmeric accent. Navy replaced pure black in December 2026: black with a large amber field read as a well-known adult-site palette, and navy reads as trust while sitting opposite kunyit on the colour wheel.

### Primary
- **Kunyit Turmeric** (`kunyit`): the only accent. Fills the tall hero leaf card, the process card, the primary pill button, the nav WhatsApp pill, site-type tags, the wordmark dot and text selection. Hover lightens to **Kunyit Light** (`kunyit-hover`). Text on kunyit is always ink.

### Neutral
- **Studio Grey** (`ground`): the sheet background; also the nav's active-section indicator on light.
- **Leaf White** (`ground-raised`): the nav pill surface on light and text on ink fields (round button, photo tiles).
- **Ink** (`ink`): all primary text, 2px stat top-rules, the round arrow button, photo-tile backing and label knockouts.
- **Ink Soft** (`ink-soft`): scrollbar thumb only.
- **Muted Stone** (`muted`): secondary text, heading-row notes, inactive nav links.
- **Hairline** (`rule`): 1px list dividers (process steps, FAQ) and the language separator.
- **Night** (`night`): page background behind the sheet and the closing contact section.
- **Night Raised** (`night-raised`): nav pill on night; the close's watermark colour.
- **Night Rule** (`night-rule`): chip outlines, footer rule, nav indicator on night.
- **Night Text / Night Muted** (`night-text`, `night-muted`): primary and secondary text on night.

### Named Rules
**The One Field Rule.** Kunyit appears as a solid, ink-texted field or pill, never as a tint, border, gradient or text colour on grey. Across a viewport it owns one or two shapes, not many.

**The Two Grounds Rule.** There are only two grounds: the grey sheet and the night close. A new section joins one of them; it never introduces a third surface colour.

## Typography

**Display Font:** Schibsted Grotesk Variable (with ui-sans-serif, system-ui)
**Body Font:** Schibsted Grotesk Variable
**Label Font:** Schibsted Grotesk Variable, uppercase at small size

**Character:** A single grotesk pushed to two extremes: compressed, heavy poster headlines against plain, regular reading text. Stylistic set `ss01` is on globally.

### Hierarchy
- **Display** (700, clamp 3rem to 7.75rem, 0.9): the hero headline, right-aligned on desktop, rising in line by line on load. Section-defining titles (Process, Contact) run larger still at 0.88 line height.
- **Headline** (700, clamp 2.6rem to 5.75rem, 0.92, -0.045em): section headings, balanced wrap.
- **Stat numeral** (700, container-sized up to 7.5rem, -0.05em, tabular): the commitment figures in the offer row.
- **Title** (650, clamp 1.375rem to 1.75rem, -0.03em): process step names; FAQ questions run a step smaller at 600.
- **Body** (400, 1rem, 1.5): reading text, held to 30-58ch measures.
- **Small** (400, 0.875rem, 1.55): step text, notes, descriptions.
- **Label** (650, 0.75rem, 0.08em, uppercase): column headings inside a grid (offer columns, contact columns) only.

### Named Rules
**The Tight Display Rule.** Anything at headline size or larger is 700 weight, negative tracking (-0.045em or tighter) and line height under 1.

**The Heading Row Rule.** A section heading stands alone on its row; any supporting note sits right-aligned on that same row in muted small text and hides on phones. Nothing sits above a heading.

## Layout

Content lives in a max 88rem wrap with fluid gutters (`gutter`). Sections are separated by large fluid vertical space (`section`) with no dividers between them. The sheet is inset from the viewport by `sheet-inset` on top and sides, flush at the bottom where the night close takes over.

Recurring grids: four equal columns for stats, columns and photo tiles (two columns under 64rem); an asymmetric 0.85fr / 1.15fr split for heading-left, list-right sections (Process, FAQ), collapsing to one column under 64rem, with the Process title sticky on desktop. The hero is a named-area grid: leaf card bottom-left, headline right, corner notes in the four corners; under 48rem it stacks left-aligned. Breakpoints in use: 30rem, 36rem, 48rem, 64rem.

## Elevation & Depth

Flat. Depth comes from the inset sheet against the night page and from the switch to the night close. The only shadows belong to the floating nav pill and its mobile menu panel: a 1px ink ring plus a soft, negatively spread ambient drop. Nothing else is lifted, at rest or on hover.

### Shadow Vocabulary
- **Nav float** (`box-shadow: 0 0 0 1px rgb(18 18 17 / 0.08), 0 6px 24px -10px rgb(18 18 17 / 0.25)`): the fixed nav pill.
- **Menu panel** (`box-shadow: 0 0 0 1px rgb(18 18 17 / 0.08), 0 16px 40px -16px rgb(18 18 17 / 0.35)`): the mobile nav dropdown.

### Named Rules
**The Only-The-Nav-Floats Rule.** The fixed nav is the single elevated object. Cards, tiles and buttons stay flat.

## Shapes

Three registers. The sheet has soft, fluid corners (`sheet`). Controls are full pills or circles (`pill`): buttons, nav, chips, tags, the active indicator. Content fields are hard rectangles with zero radius: the kunyit cards and the photo tiles. The mobile nav panel (`panel`) is the one intermediate radius.

The hero leaf card carries a punched binding hole: a circular mask cut through to the ground on the card's axis (62% down on desktop, right-centred on phones). Labels on photos sit on ink knockout bars that clone across line breaks.

## Components

### Buttons
- **Shape:** full pill (`pill`), 3.25rem tall (3.75rem in the close).
- **Primary:** kunyit field, ink text at 650 weight, trailing arrow icon.
- **Hover / Focus:** lightens to kunyit-hover, arrow slides 3px right; press scales to 0.97. Focus is a 2px ink outline offset 3px (kunyit on night).
- **Round arrow button:** 3.5rem ink circle with leaf-white arrow paired with a text label; on hover fills kunyit and rotates -45deg.

### Chips
- **Style:** night ground, 1px night-rule outline, pill, 0.8125rem, a small kunyit dot leading. Outline brightens to night-muted on hover.
- **Site-type tag:** small kunyit pill pinned top-left on a photo tile.

### Cards / Containers
- **Kunyit field card:** square corners, solid kunyit, ink text, no border or shadow; content pinned to the bottom edge. The tall hero variant is the leaf card with the binding hole.
- **Stat column:** no box; a 2px ink top rule over a giant numeral, label and muted note.
- **Photo tile:** square-cornered, ink-backed, photo covers the tile and scales to 1.04 on hover over 1.2s; labels on ink knockouts.

### Navigation
- **Style:** fixed, centred floating pill on leaf white: wordmark with kunyit dot, muted section links, kunyit WhatsApp pill.
- **States:** a pill indicator slides to the active section; active and hovered links go to full ink. Over the night close the pill inverts to night-raised with night text.
- **Mobile:** full-width pill (max 26rem) with a Menu button; links drop into a rounded panel below.

### Lists (Process, FAQ)
Hairline-divided rows. Process rows: tabular step number, title, small text. FAQ rows use native details/summary with a plus icon that rotates 45deg when open.

### Watermark
Giant 700-weight "MBC STUDIO", -0.06em tracking, 0.75 line height, behind content: near-invisible ink on the sheet, night-raised on the close.

## Do's and Don'ts

### Do:
- **Do** give kunyit whole fields (cards, pill buttons) with ink text on top.
- **Do** set headlines at 700 with tracking of -0.045em or tighter and line height under 1.
- **Do** divide lists with 1px hairline rules and stats with 2px ink top rules instead of boxes.
- **Do** keep controls pill or circle shaped, and content fields square-cornered.
- **Do** put a section's supporting note on the heading row, right-aligned, muted and small.
- **Do** ease movement with `cubic-bezier(0.16, 1, 0.3, 1)` and respect reduced motion.

### Don't:
- **Don't** introduce a second accent colour or tint kunyit into washes and gradients.
- **Don't** place kickers, eyebrows or section index numbers above headings; numbered rows belong only inside an ordered process list.
- **Don't** add shadows to cards, tiles or buttons; only the nav floats.
- **Don't** round the kunyit fields or photo tiles.
- **Don't** add a third ground between the grey sheet and the night close.

## Exception: the club sample

`/club/` is a fictional Bali nightclub, Levante, built on the same `Demo` shell as the sites under `/work/`, in English only. Its look is its own and none of it carries over to the studio pages.

- **Idea:** the page is one night. It opens on midnight ink, cuts to first light at the reservation form and ends at sunrise. The cut is clean: an empty gradient band between the two read as a missing section. The header follows the ground it is over. In the close, LEVANTE rises from the sea horizon in silhouette as the page scrolls; with reduced motion it simply stands there.
- **Wordmark:** LEVANTE in Playfair 300 (optical size 60), capitals, 0.02em tracking, ivory at night and ink by day. The subset `_playfair.woff2` and its OFL licence sit in `src/pages/club/`. Hero, header and close only.
- **Type:** Albert Sans for everything else, 400 with 500 where needed, 350 for headings and 300 for artist names, sentence case, lining tabular figures. Five sizes: small 0.875rem, text 1rem, lead 1.25rem, section heading 1.5 to 2rem, artist name 2 to 2.375rem. After the wordmark, artist names are the largest text.
- **Posters:** one series. Artist and sound at the bottom left, same size and margins on each; only the photo changes. On wide screens the next night headlines the rail at about twice the width.
- **Colour:** ink `#0b0d12` and warm ivory `#f3eee4` by night; first light `#e6e2e0` running into the sky `#e2dad4` by day. No accent colour: photos and film carry all the warmth.
- **Controls:** one main action per view, ivory with ink text on photos and ink with ivory text on light grounds; everything else is a hairline outline or underlined text. Form fields are square paper boxes with a full border, a label above and an example inside; bare hairlines did not read as a form; errors are one line below in `#8c2f2a`. Selected is an ink underline or a fine ink outline; sold out is greyed and says so. The studio bar and toast take the same treatment on this page.
- **Copy:** plain club facts. Headings are one or two words.
- **Structure:** full-screen film with the name centred, poster rail, running order by room, artist wall, venue, booth clip and gallery, working reservation form, visit, sunrise. Nights retire themselves by Bali time.
- **Photos:** Unsplash stock, film clips from Pexels. Artists are invented, so their photos stay in silhouette, shadow or blur.
