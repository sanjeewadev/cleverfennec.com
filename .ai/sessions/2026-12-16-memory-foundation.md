# Session — AI Memory Foundation

**Date:** 2026-12-16  
**Type:** project infrastructure / knowledge management  
**Memory phase:** 1 of 3

## Goal

Create repository-owned AI memory so a new AI session can understand Clever Fennec Studio without relying on a long previous chat.

## Context

The website had reached phase 8 of a 10-phase public-site plan. Development was intentionally stopped so the owner could discuss the broader business and improve continuity between AI sessions.

## Decision

Use a vendor-neutral, Git-versioned architecture:
- root `AGENTS.md` as the entry point,
- Markdown for narrative knowledge,
- YAML for compact machine-readable state,
- short session records only when genuinely useful.

The existing Next.js-generated `AGENTS.md` blocks are retained and combined with project-specific guidance.

## Added knowledge layers

1. Identity — `project.md`
2. Business — `business.md`
3. Rules — `rules.md`
4. Architecture — `architecture.md`
5. Durable choices — `decisions.md`
6. Future direction — `roadmap.md`
7. Current state — `status.md` and `state.yaml`
8. Reusable experience — `lessons.md`
9. Supporting history — `sessions/`

## Constraint

This is durable repository memory, not a private diary. Do not commit secrets, credentials, customer-sensitive data or sensitive personal information.

## Next phase

Add automated/semi-automated maintenance rules and validation so stale or contradictory memory is easier to detect.
