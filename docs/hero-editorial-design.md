# Editorial homepage hero — approved direction

Owner selected the second editorial mockup on 2026-12-21. This is a bounded homepage hero redesign, not a site-wide rebrand or restart of launch phases. Existing brand rules remain authoritative outside the hero.

## Composition
- Warm ivory canvas, charcoal extended uppercase headline, muted grey secondary line, orange punctuation and restrained geometric accents.
- Desktop headline: THOUGHTFUL / BY DESIGN. / CLEVER BY / NATURE. Use real semantic H1 text, not an image. Adapt wrapping on smaller screens.
- Fine editorial grid rules, orange quarter-circle, star and stripe motif; decorative elements hidden from assistive technology.
- Wide sculptural artwork of orange, ivory and charcoal folded ribbons, subtly evoking fennec ears. Separate artwork from text and controls; do not use a screenshot as the hero. Preserve canonical logo, not the generated mockup logo.
- Retain clear website-service description and existing Discuss your project and View our work destinations. Keep the existing header and all subsequent sections unchanged.

## Typography and assets
Trial existing Manrope first; evaluate locally hosted Syne ExtraBold or Unbounded if a wider display face is needed. Any new face must have verified redistribution license and be scoped to the hero. Keep DM Sans and global typography unchanged. Artwork must be original, optimized WebP/AVIF or lightweight SVG, with a mobile crop and no embedded text. Artwork and font selection are not yet finalized.

## Implementation
Chat 2: implement in hero.tsx and hero.module.css with local assets; preserve routes, accessibility, global styles and other sections. Use existing tokens, responsive grid, and no unnecessary dependencies. Chat 3: one-time entrance and restrained optional motion, reduced-motion support, keyboard and responsive checks at 320, 390, 768, 1024 and 1440px; lint/build and memory review. Check contrast, overflow, image loading and layout stability. No main changes or deployment.

## Stage 1 status
Dev branch source and repository working agreement reviewed. Design direction documented. Production artwork and licensed display font still need preparation and verification before implementation. No runtime changes in this stage.
