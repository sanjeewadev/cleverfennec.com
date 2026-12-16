# Clever Fennec AI Project Memory

This directory is the durable, repository-owned memory for Clever Fennec Studio. It lets a fresh AI session understand the project without depending on a long prior chat and is intended to work across ChatGPT, Codex, Claude, Cursor, Copilot and future tools.

## Principles

1. The repository owns durable project memory.
2. Distill decisions, goals, constraints, architecture, current state and reusable lessons; do not archive every chat.
3. Separate slow-changing knowledge from fast-changing state.
4. Use Markdown for narrative knowledge and YAML for compact machine-readable state.
5. Never store secrets or sensitive private data.
6. Automate detection and consistency checking, not strategic meaning.

## Files

| File | Responsibility |
| --- | --- |
| `../AGENTS.md` | Entry point, read order and AI working protocol |
| `state.yaml` | Compact current state |
| `project.md` | Identity, purpose and scope |
| `business.md` | Commercial model and validation strategy |
| `rules.md` | Brand, Git, quality and truthfulness rules |
| `architecture.md` | Technical system map |
| `decisions.md` | Durable decision log with rationale |
| `roadmap.md` | Current sequencing and future experiments |
| `status.md` | What is done, open and next |
| `lessons.md` | Reusable lessons and proven fixes |
| `maintenance.md` | Update triggers, commands and end-of-session protocol |
| `fresh-session-test.md` | Semantic acceptance test for zero-context AI onboarding |
| `baseline.json` | Reviewed hashes/routes used for drift detection |
| `sessions/` | Supporting summaries of substantial sessions only |

## Fresh-session bootstrap

Use:

> Read `AGENTS.md` and the Clever Fennec AI memory before doing any work. Tell me the current project state and relevant constraints first.

A fresh AI should follow the read order in `AGENTS.md`, distinguish current state from historical notes, and avoid resuming paused implementation merely because an older roadmap contains unfinished work.

## Maintenance

At the start of substantial work, prefer `npm run ai:status`. Before closing work that changes durable facts, follow `maintenance.md`, refresh the reviewed baseline with `npm run ai:snapshot`, then run `npm run ai:check`.

The baseline uses Git-clean-equivalent SHA-1 fingerprints so checkout-only LF/CRLF differences do not create false drift across Linux and Windows.

## Status vocabulary

- **idea** — worth considering, not committed.
- **planned** — intentionally on the roadmap.
- **active** — currently being worked on or tested.
- **paused** — intentionally stopped for now.
- **validated** — supported by real evidence.
- **deprecated** — retained for history but no longer current.
- **blocked** — cannot proceed until a named dependency is resolved.

## Memory-system status

The three-phase memory build is complete as of 2026-12-16:

- Chat 1: foundation — completed.
- Chat 2: maintenance/validation — completed.
- Chat 3: fresh-session testing/hardening — completed.

From now on, memory maintenance is part of ordinary project work rather than a separate development track.
