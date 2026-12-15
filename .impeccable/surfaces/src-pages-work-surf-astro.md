---
version: 1
slug: "src-pages-work-surf-astro"
primary_target: "src/pages/work/surf.astro"
related_targets: []
---

# Sample: Ombak Surf School (`/work/surf/`)

Scope: one fictional demo site for MBC Studio prospects. Mode: Persuade. Sample bar on every page. Prices, times and the surf report are demonstration data, labelled as samples.

## Direction contract

THESIS: A surf magazine cover you can scroll. A bright beach photo fills the first screen, a dry-brush headline ("Everyone falls the first hundred times.") sits on the sky and overlaps the surfer's board, and a clean editorial column on the right reads like the opening of a feature. Replaces the earlier 80s-poster direction at the user's request (reference: an editorial surf-magazine layout).

OWN-WORLD:
- Ink #121212, editorial red #d23b33 for the masthead, CTAs and kicker accents, pale sky #e3eef0, paper #fbfaf7, hairlines #d9dcdb.
- Type: Permanent Marker with an SVG displacement filter (#dry-brush) for the headline, quote, numbers and times; Geist (from the Demo layout) for everything else. Uppercase kickers with a red "/ section" suffix.
- Layout: a 9rem left index column (menu, "Your level") on desktop that every section header and grid aligns to.

STORY: Everyone falls (hero + head coach intro) → lessons as three numbered features → surf report and tide → the coach, in his words → field guide to four breaks → a morning with us → questions asked on WhatsApp → Paddle out (sunset photo + booking form).

FIRST VIEWPORT: White top bar (red OMBAK wordmark, sample surf-report ticker, red "Book a lesson" block). Full-bleed photo scaled to 116% so the surfer sits between the headline and the right column. Below 64rem the headline sits on the photo's sky colour and the photo starts under it with a faded top edge, so the headline never crosses the surfer's face.

Photos: Unsplash, hotlinked through img() in src/data/photos.ts. Prices, times, the report and the letter-writers are sample data.
