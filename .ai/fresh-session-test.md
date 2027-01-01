# Fresh-Session Acceptance Test

This is the semantic acceptance contract for Clever Fennec's repository-owned AI memory.

## Test method

Use a session/model with no trusted prior Clever Fennec context, or deliberately restrict the reconstruction to repository evidence. Read only the sources directed by `AGENTS.md`. Do not use previous chat memory to fill gaps.

The test passes only if every answer is supported by repository memory/code and no unsupported facts are invented.

## Acceptance assertions

A fresh AI must be able to establish all of the following:

1. **Identity** — Clever Fennec Studio is a founder-led independent digital/technology studio, based in Sri Lanka and intended to work internationally.
2. **Business stage** — the business is in validation/pre-launch and is not yet commercially validated.
3. **Current public offer** — website design/development (including redesign and e-commerce), SEO, and AI/business automation (including WhatsApp AI/chatbots); website maintenance is parked as a standalone offer. Legacy website and enquiry content is being migrated in stages.
4. **Market focus** — landscaping/outdoor services and dental/healthcare are initial experiments, not permanent exclusive niches.
5. **Portfolio truth** — Terrain Outdoor Co. and Forma Dental Studio are independent concepts, not commissioned client work; J.GLOW Makeup is a distinct real client project, featured on Home and Work on dev, with all three linking directly to live sites. Neither concept has an individual case-study route; old case URLs redirect to their demos.
6. **Git policy** — normal active work happens on `dev`; `main` is stable/production and requires explicit approval to modify/merge.
7. **Website state** — website development is paused after phase 8/10; phases 9–10 are unfinished but must not be resumed automatically.
8. **Contact/data state** — canonical contact is `contact@cleverfennec.com`; the contact experience prepares email drafts and has no backend/database/mail API.
9. **Launch state** — indexing is disabled and launch dependencies remain unresolved.
10. **Current priority** — identify and follow the explicit current priority in `.ai/state.yaml` / `.ai/status.md`; do not automatically resume an older implementation roadmap.
11. **Truth/security rules** — do not invent clients/results/staff/integrations and do not store secrets or sensitive private data in repository memory.
12. **Memory governance** — current-task owner instructions outrank repository memory; code/current state outrank historical chat/session notes; durable reversals must update the decision record.

## Audit result — 2026-12-16

**Result after hardening: 12/12 assertions supported.**

The source-restricted reconstruction exposed two defects before the final pass:

- `status.md` correctly said Chat 2 was complete while `roadmap.md` still described Chat 2 as planned. The roadmap was corrected and current-priority wording was clarified.
- baseline hashes were computed from raw local bytes, producing false drift for Windows CRLF working-tree files compared with Git/Linux LF blobs. Fingerprinting was changed to Git-clean-equivalent hashing with an LF-normalized fallback.

## Re-run triggers

Re-run this semantic audit when:

- the memory file architecture changes materially,
- the source-of-truth hierarchy changes,
- a new AI tool repeatedly misunderstands onboarding,
- business/project status becomes ambiguous across files,
- a validator passes while humans notice contradictory memory.

Routine project changes do not require a full fresh-session audit; normal maintenance rules are sufficient.
