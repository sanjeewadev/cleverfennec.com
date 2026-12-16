# Clever Fennec AI Project Memory

This directory is the durable, repository-owned memory for Clever Fennec Studio. It lets a fresh AI session understand the project without depending on a long prior chat and is intended to work across ChatGPT, Codex, Claude, Cursor, Copilot and future tools.

## Principles

1. The repository owns durable memory.
2. Distill decisions, goals, constraints, architecture, current state and reusable lessons; do not archive every chat.
3. Separate slow-changing knowledge from fast-changing state.
4. Use Markdown for narrative knowledge and YAML for compact machine-readable state.
5. Never store secrets or sensitive private data.

## Files

| File | Responsibility |
| --- | --- |
| `../AGENTS.md` | Entry point and AI working protocol |
| `state.yaml` | Compact current state |
| `project.md` | Identity, purpose and scope |
| `business.md` | Commercial model and validation strategy |
| `rules.md` | Brand, Git, quality and truthfulness rules |
| `architecture.md` | Technical system map |
| `decisions.md` | Durable decision log with rationale |
| `roadmap.md` | Sequencing and future experiments |
| `status.md` | What is done, open and next |
| `lessons.md` | Reusable lessons and proven fixes |
| `sessions/` | Short summaries of substantial sessions |

## Fresh-session bootstrap

Use:

> Read `AGENTS.md` and the Clever Fennec AI memory before doing any work. Tell me the current project state and relevant constraints first.

## Status vocabulary

- **idea** — worth considering, not committed.
- **planned** — intentionally on the roadmap.
- **active** — currently being worked on or tested.
- **paused** — intentionally stopped for now.
- **validated** — supported by real evidence.
- **deprecated** — retained for history but no longer current.
- **blocked** — cannot proceed until a named dependency is resolved.

Chat 1 establishes the foundation. Validation/maintenance tooling belongs to Chat 2; fresh-session hardening belongs to Chat 3.
