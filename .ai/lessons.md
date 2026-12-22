# Reusable Lessons

## L-001 — Development progress is not business validation
A polished website or more features do not prove demand. Once the minimum credible sales foundation exists, prefer bounded customer experiments over speculative development.

## L-002 — Focus the experiment without trapping the brand
Industry-specific pages and outreach can be narrow while the parent brand remains flexible.

## L-003 — Concept work requires explicit truth labels
Keep concept status visible and avoid language implying client approval, measured impact or a commercial relationship.

## L-004 — Use platform capabilities before adding dependencies
Add dependencies when they solve a real problem, not just because a library exists.

## L-005 — Windows stale-style recovery
Preferred recovery: stop server, pull latest `dev`, run `npm run dev:clean`, hard-refresh. Fallback: remove `.next`, then run `npm run dev`.

## L-006 — Contact UX must reflect real delivery behavior
Without a backend mail service, do not show a fake success state. The current form prepares an email draft explicitly.

## L-007 — Keep Next.js-generated AGENTS blocks
Next.js 16.5.1 may restore agent instruction blocks in root `AGENTS.md`; project-specific instructions must coexist with them.

## L-008 — Durable memory should be distilled
Store durable goals, active rules, current state, architecture, decisions/rationale and reusable lessons—not every rejected idea, debug command, casual conversation, secret or sensitive private detail.

## L-009 — Automation should catch forgetting, not invent meaning

A validator is good at detecting missing files, changed routes, version drift and stale reviewed baselines. It is not trustworthy enough to decide that a business strategy or architectural rationale changed. Keep semantic memory review-driven.


## L-010 — Fingerprint Git meaning, not checkout line endings

Raw working-tree bytes are not a portable baseline for text files. Windows CRLF and Linux LF can represent the same Git content. Drift detection should use Git clean-filter-aware hashes, with normalized-text fallback when Git is unavailable.

## L-011 — A fresh-session audit catches semantic drift that schema checks miss

Mechanical validation can pass while two memory documents disagree about what is current. Periodically test whether a source-restricted, zero-context reconstruction produces one coherent project state.

## L-012 — Full-width backgrounds must respect the scrollable viewport

A centered container's decorative pseudo-element expanded with `calc(50% - 50vw)` can include the width of a classic vertical scrollbar and create horizontal scrolling. Put the shared background on a full-width normal-flow ancestor instead; preserve the inner container and avoid globally clipping overflow. Verify `document.documentElement.scrollWidth === document.documentElement.clientWidth` with non-overlay scrollbars as well as narrow layouts.
