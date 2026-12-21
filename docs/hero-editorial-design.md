# Editorial homepage hero — design history and current direction

## Current direction: Organic Editorial (2026-12-21)

The owner superseded the ribbon-based design below with a new, simpler original composition inspired by asymmetric editorial design. Keep the warm ivory site canvas and canonical header; use oversized right-aligned Syne ExtraBold, ample negative space, original soft orange organic CSS form at the lower right, and supporting copy/actions at the lower left. No stars, stripes, ribbons or quarter circles. Retain semantic H1, existing CTA destinations, truthful studio copy and footer detail. At narrow widths the heading and intro stack, and the shape remains within the headline area.

- New Chat 1: static responsive layout, no custom animation or new dependencies.
- New Chat 2: controlled organic motion, headline entrance and subtle pointer response, with reduced-motion support.
- New Chat 3: final visual polish, responsive/accessibility/performance QA.

Chat 1 static verification: production lint/build passed; Chromium checked 320, 390, 768, 900, 901, 1024, 1280, 1440 and 1920px with no page errors, horizontal overflow, headline wrapping or legacy ribbon requests. Both CTA routes were exercised by keyboard, and the heading remains visible with JavaScript disabled.

Only the hero component and its CSS module change at runtime. The original ribbon assets remain available but are no longer requested. All other sections and main are unchanged.

## Historical direction (superseded)

Owner selected the second editorial mockup on 2026-12-21. This is a bounded homepage hero redesign, not a site-wide rebrand or restart of launch phases. Existing brand rules remain authoritative outside the hero.

## Composition
- Warm ivory canvas, charcoal extended uppercase headline, muted grey secondary line, orange punctuation and restrained geometric accents.
- Desktop headline: THOUGHTFUL / BY DESIGN. / CLEVER BY / NATURE. Use real semantic H1 text, not an image. Adapt wrapping on smaller screens.
- Fine editorial grid rules, orange quarter-circle, star and stripe motif; decorative elements hidden from assistive technology.
- Wide sculptural artwork of orange, ivory and charcoal folded ribbons, subtly evoking fennec ears. Separate artwork from text and controls; do not use a screenshot as the hero. Preserve canonical logo, not the generated mockup logo.
- Retain clear website-service description and existing Discuss your project and View our work destinations. Keep the existing header and all subsequent sections unchanged.

## Typography and assets
Use the prepared Syne variable Latin WOFF2 at weight 800 for the hero headline only; retain Manrope and DM Sans outside this scope. Source: Google Fonts `ofl/syne/Syne[wght].ttf` (SIL OFL 1.1); upstream blob af1814d0f4d9d4302b57c9b0f5aab4c85847479a; license kept alongside the subset. The Latin subset preserves the variable weight axis. Use `@font-face` scoped by a uniquely named family in the hero CSS module, with `font-display: swap` and Manrope fallback; do not change root layout or global font tokens. Fit the headline via fluid sizing and intentional line breaks rather than stretching or shrinking body text.

Prepared original, text-free artwork assets (generated specifically for the selected design):
- `public/images/hero/editorial-ribbons.webp` — 1920 × 640, 36,950 bytes.
- `public/images/hero/editorial-ribbons-small.webp` — 960 × 320, 13,202 bytes.
- `src/app/fonts/syne-hero-latin.woff2` — local display font; `src/app/fonts/syne-OFL.txt` — license.

Use responsive `picture`/image source sizing (or equivalent Next Image behavior); position the right-rising orange fold near the right side and preserve clean space under text. On mobile place imagery below the heading/CTA, and choose a right-biased crop if needed. Do not force desktop line breaks or cover text with artwork. The approved reference screenshot showed a large extended typographic lockup, geometric quarter-circle/stripe/star, and a rising sculptural ribbon across the bottom-right; this artwork is an original matching interpretation, not the screenshot.

## Implementation
Chat 2: implement in hero.tsx and hero.module.css with local assets; preserve routes, accessibility, global styles and other sections. Use existing tokens, responsive grid, and no unnecessary dependencies. Chat 3: one-time entrance and restrained optional motion, reduced-motion support, keyboard and responsive checks at 320, 390, 768, 1024 and 1440px; lint/build and memory review. Check contrast, overflow, image loading and layout stability. No main changes or deployment.

## Stage 1 status
Complete: dev source and repository agreement reviewed, selected reference inspected, original art generated and converted into optimized WebPs, font sourced and subset with its license. Assets were ready for Chat 2. No runtime changes were made in Stage 1.

## Stage 2 status
Complete: responsive editorial layout implemented in `src/components/home/hero.tsx` and `hero.module.css`. The heading uses the local Syne font, real text and CSS geometric accents. The existing project/contact links and studio description remain. The artwork is decorative and uses a responsive source; on narrow screens it follows the CTA instead of sitting behind it. No global stylesheet, header, subsequent homepage section or other page was changed. No runtime dependencies added.

Static implementation verified with lint, production build and Chromium at 320, 390, 768, 901, 1024, 1280, 1440 and 1920px. The former Stage 3 is cancelled in favor of the new Organic Editorial sequence above.
