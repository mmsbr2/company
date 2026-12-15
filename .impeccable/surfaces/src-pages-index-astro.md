---
version: 2
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/id/index.astro", "src/components/Landing.astro"]
---

# Home (EN `/`, ID `/id/`)

Scope: the single marketing page, both locales. Mode: Persuade. Rebuilt December 2026.
The poster/"Mission forge" build described in DESIGN.md has been replaced by the version below.

Message: MBC Studio is a design and development studio. It does design (UI/UX, brand identity),
websites, web apps and business systems, and iOS/Android apps. Primary action: WhatsApp
(+62 896 8899 6068), with email (krismahadhika@gmail.com) as the second channel.

## Hard rules

- No prices, packages, "starting from", Rp/IDR, discounts or costs anywhere on the page.
- No placeholders, invented clients, logos, testimonials or statistics.
- The four `/work/*` pages are presented as sample sites for fictional businesses, using real screenshots.
- Concept app screens (Laras back office, Ombak app) are labelled as drawn for this page, not client products.

## Inspiration (patterns taken)

Sources looked at: Awwwards "design agencies" listing, Dribbble agency/studio landing-page collections,
and the homepages of Locomotive, Instrument, BASIC/DEPT, Metalab and Pentagram.

1. One-sentence positioning hero with one primary CTA and a location line (Locomotive, Instrument).
2. Services as a few big pillars, each with a short line and a discipline list (Instrument's three pillars, Pentagram's taxonomy). Here: four numbered rows.
3. Work as large, image-led cards with an index counter ("01 / 04"), bold name, one-line summary and a single link (BASIC/DEPT, Metalab).
4. Numbered section labels on a hairline rule, with an oversized heading beside them (common to Awwwards agency winners).
5. A contact-led dark footer where the phone number and email are the biggest things on the screen (BASIC/DEPT).

Left out on purpose: client-logo and award strips (there are no clients or awards to show).

## Structure

Sticky nav → hero (headline, lead, CTAs, discipline list, device composition of sample screenshots)
→ 01 Services (four rows + concept app screens) → 02 Sample work (four alternating cards)
→ 03 Process (four steps + ownership line) → 04 Contact (dark footer).

Assets: `public/home/*-desktop.webp` (1440×860 viewport, sample bar cropped, 1200 wide) and
`*-phone.webp` (390×804 viewport at 2x, 520 wide), captured with headless Chrome from a local
`BASE_PATH=/company/` build. `og.webp` is a 1200×630 capture of this page's hero.
