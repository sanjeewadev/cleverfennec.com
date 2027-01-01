# Durable Decisions

## D-001 — Founder-led studio, not a fictional agency
**Status:** active  
Present Clever Fennec as a genuine founder-led independent studio. Do not invent scale, staff, offices, client counts, testimonials or credentials.

## D-002 — Broad brand, focused offers
**Status:** active  
Keep the brand broad enough to evolve while publicly offering only a small set of deliverable services.

## D-003 — Websites are the initial commercial entry point
**Status:** superseded by D-019
Launch with website design/development, redesign/improvements and website care. Automation/integration/AI/product ideas remain experiments until intentionally promoted.

## D-004 — Initial industries are experiments, not permanent niches
**Status:** active  
Use landscaping/outdoor services and dental/healthcare for focused testing without describing the studio as exclusive to them.

## D-005 — Portfolio concepts must be labelled honestly
**Status:** active  
Terrain and Forma are independent concepts, not commissioned work. Never fabricate outcomes or testimonials.

## D-006 — Personal and commercial identities stay distinct
**Status:** active  
`sanjeewa.dev` is personal/career identity; Clever Fennec is the commercial studio.

## D-007 — Current contact flow stays infrastructure-light and honest
**Status:** active  
Use email-draft/mailto until an actual mail backend/provider is intentionally configured. Do not claim a message was sent.

## D-008 — Search indexing remains disabled before launch
**Status:** active  
Keep noindex/nofollow until final domain, contact, rights, metadata and deployment checks are complete.

## D-009 — Development happens on dev
**Status:** active  
Use `dev` for active work and keep `main` stable until explicitly approved for production.

## D-010 — Prefer validation over speculative building
**Status:** active  
After the public foundation is ready, prioritize customer acquisition and bounded experiments over endless feature development.

## D-011 — Repository-owned AI memory
**Status:** active  
**Date:** 2026-12-16  
Store durable AI project context in `AGENTS.md` and `.ai/`. Committed project knowledge outranks remembered chat context when they conflict, subject to current owner instructions.

## D-012 — Detect memory drift; do not auto-author strategy

**Status:** active  
**Date:** 2026-12-16  
**Decision:** Automate mechanical consistency checks and reviewed baselines, but keep semantic memory changes review-driven.  
**Reason:** Source diffs can reveal that memory may be stale, but they cannot reliably infer business intent, rationale or whether a strategy changed.  
**Implication:** `ai:check` fails on unreviewed watched-file drift; `ai:snapshot` is run only after the relevant memory has been reviewed/updated.


## D-013 — Memory fingerprints are cross-platform Git-content fingerprints

**Status:** active  
**Date:** 2026-12-16  
**Decision:** Compare watched text files using Git clean-filter-aware blob hashes rather than raw working-tree bytes.  
**Reason:** Windows CRLF checkouts and Linux LF checkouts can represent identical repository content; raw-byte hashes created false drift.  
**Implication:** Baselines are portable between the owner's Windows environment and Linux CI, while real content changes still fail validation.

## D-014 — Fresh-session reconstruction is the semantic acceptance test

**Status:** active  
**Date:** 2026-12-16  
**Decision:** Treat `.ai/fresh-session-test.md` as the acceptance contract for major memory-system changes.  
**Reason:** Schema and hash checks cannot prove that a new AI will form the correct business and project mental model.  
**Implication:** Re-run the source-restricted reconstruction audit when the memory structure changes materially or onboarding becomes ambiguous.


## D-015 — Dedicated Clever Fennec contact address is canonical

**Status:** active  
**Date:** 2026-12-17  
**Decision:** Use `contact@cleverfennec.com` as the canonical public studio email.  
**Reason:** Clever Fennec now has its own verified business contact identity; the founder's personal `sanjeewa.dev` email should no longer represent the studio.  
**Implication:** Footer, contact page, enquiry drafts and future launch configuration should resolve to `contact@cleverfennec.com` unless intentionally overridden with another verified studio inbox.

## D-016 — About page should show the real founder

**Status:** active  
**Date:** 2026-12-17  
**Decision:** Use an authentic founder portrait on the About page and link subtly to `sanjeewa.dev` for personal/professional context.  
**Reason:** The About page should build trust by introducing the person behind the founder-led studio rather than repeating another brand-art panel.  
**Implication:** Keep the portrait factual and restrained; do not turn the About page into a duplicate personal portfolio.

## D-017 — Bounded editorial homepage hero redesign
**Status:** superseded by D-018  
**Date:** 2026-12-21  
**Decision:** Implement the owner's selected editorial mockup with bold uppercase typography, orange geometric accents, and original folded-ribbon art. Use Syne ExtraBold for the hero only; retain canonical brand assets and Manrope/DM Sans elsewhere.  
**Reason:** The homepage must communicate the studio's design capability at first glance.  
**Implication:** Limit work to the hero in three chats, preserve all other sections, routes and public offers, and do not modify main or resume launch phases. See `docs/hero-editorial-design.md`.

## D-018 — Organic Editorial homepage hero
**Status:** active  
**Date:** 2026-12-21  
**Decision:** Replace the ribbon-heavy layout with the owner's preferred minimal asymmetric composition: right-aligned Syne headline, warm ivory and a single soft organic orange form. Preserve existing copy, CTA destinations, brand and all other sections.  
**Reason:** The owner prefers expressiveness through typography, whitespace and controlled motion rather than many graphic elements.  
**Implication:** New Chat 1 static layout; Chat 2 motion; Chat 3 final QA. Previous artwork remains in Git history and assets; no main or production changes. Do not reproduce another studio's exact design.


## D-019 — Three focused service categories and staged premium redesign
**Status:** active
**Date:** 2026-12-22
**Decision:** The owner approved Website Design & Development (including redesign and e-commerce), Search Engine Optimisation (SEO), and AI & Business Automation (including custom WhatsApp AI/chatbots). Website maintenance is not a standalone offer for now. The Services page is redesigned one section at a time, with a planning/approval chat followed by implementation.
**Implication:** Migrate remaining legacy Services sections, structured content, enquiry options and other page copy in subsequent approved steps. Do not imply client outcomes, live prototypes or unverified integrations. Keep main, deploy and launch status unchanged.

Owner decision: Industries is parked, not deleted. Removed from shared header/mobile/footer navigation; temporary redirects send /industries and its descendants to /services. Existing industry source, assets, route inventory and market research remain intact. Do not restore or redesign without owner approval. Runtime redirect/navigation checks pending.


## D-020 — Smart floating navigation, Option A
**Status:** active
**Date:** 2026-12-23
**Decision:** Keep the existing navbar design at the top of each page. On meaningful downward scrolling, hide it; on upward scrolling, reveal a light rounded floating version using the same brand, links and CTA. Restore the existing header near the page top. Keep the existing responsive mobile menu usable while open.
**Implication:** Three scoped steps: foundation, premium motion/spacing refinement, then end-to-end QA. Preserve the original top design, accessibility, routes, no-JavaScript fallback and document flow. Do not add dependencies or modify `main`, `deploy`, or launch status.


## D-021 — Add J.GLOW Makeup to portfolio
**Status:** active
**Date:** 2027-01-01
**Decision:** J.GLOW Makeup is a real client project. Replace only the homepage Forma slot; append J.GLOW as project three on Work. Retain both independent concepts on Work. No dedicated J.GLOW case-study route in this sequence.
**Implication:** Stage content/assets first; then wire homepage and Work with a live website destination (no broken detail link), truthful mixed-status wording, and genuine screenshots. No main/deploy changes.

## D-022 — Direct live portfolio links only

**Status:** active
**Date:** 2027-01-01
**Decision:** All three projects link directly to their live sites, in new tabs, with no individual project pages. Terrain and Forma retain independent-concept status; J.GLOW remains a client project. Forma uses the owner-provided public demo URL.
**Implication:** Centralize shared project metadata and remove obsolete case-study routes and components. Redirect both former URLs to their live demos with reversible 307 redirects. Preserve approved imagery, listing layouts and order, and unrelated pages. Do not restore case studies without explicit approval. Dev only.
