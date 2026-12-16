# AI Memory Maintenance Protocol

This file defines how Clever Fennec's repository-owned memory stays useful without turning into an automated transcript dump.

## Core rule

**Automate detection and validation. Do not automate strategic meaning.**

Scripts may detect changed facts, missing files, route drift, version mismatches and stale review baselines. They must not decide that a business strategy, positioning decision or architectural rationale changed merely because source code changed.

Semantic memory updates require review by the owner and/or the AI working on the task.

## Commands

### `npm run ai:status`

Read-only summary of:
- project/business stage,
- website phase,
- AI-memory phase,
- current priority,
- contact/indexing state,
- Git branch/HEAD/dirty state,
- whether watched files have drifted from the last reviewed baseline.

Use this at the start of a substantial session.

### `npm run ai:check`

Read-only validator. It checks:
- required memory files,
- supported `state.yaml` syntax,
- required state fields,
- phase-count consistency,
- Next/React versions against `package.json`,
- presence of AI scripts,
- contact fallback against memory,
- indexing implementation against memory,
- concept status against portfolio source,
- root `AGENTS.md` project and Next.js blocks,
- documented route inventory,
- reviewed-baseline drift.

An error means the repository should not be considered memory-consistent yet.

Warnings are informational and do not fail the command.

### `npm run ai:snapshot`

Writes `.ai/baseline.json` from the current reviewed working tree.

This command is intentionally **not** an automatic fix. Run it only after:
1. reviewing the source changes,
2. updating semantic memory where needed,
3. deciding that remaining watched-file changes do not require further memory edits.

It refuses to run on `main` by default.

### `npm run ai:session -- "Title"`

Creates a dated session-note template for a substantial session. Do not use it for every chat or minor bug fix.

## Files watched for drift

The baseline tracks the files most likely to change durable project facts:
- root AI instructions,
- package/framework configuration,
- root metadata/indexing,
- site/navigation/contact/project/service/industry structured content,
- core `.ai/` memory files,
- AI-memory scripts and workflow,
- App Router page inventory.

This is intentionally selective. Styling and component implementation files are not all watched because routine UI changes should not create memory noise unless they alter durable project facts.

## Update triggers

### Always review memory when these change

| Project change | Memory to review |
| --- | --- |
| Business positioning, offer or target market | `business.md`, `project.md`, `decisions.md`, `state.yaml`, `status.md` |
| A durable strategic choice is made/reversed | `decisions.md`, often `roadmap.md`/`status.md` |
| Framework, dependency, integration or data-flow change | `architecture.md`, `rules.md` if needed, `state.yaml` |
| Public route added/removed | `architecture.md`, possibly `status.md`/`roadmap.md` |
| Branch workflow changes | `AGENTS.md`, `rules.md`, `state.yaml`, decision record if durable |
| Contact backend/email behavior changes | `architecture.md`, `rules.md`, `state.yaml`, `status.md` |
| Indexing/launch state changes | `state.yaml`, `status.md`, `rules.md`/`architecture.md` as needed |
| Portfolio concept becomes real client work | `project.md`, `business.md`, `state.yaml`, `decisions.md`, website source |
| Website phase/priority changes | `status.md`, `roadmap.md`, `state.yaml` |
| Repeated problem + proven fix | `lessons.md` |

### Usually no semantic update needed

- CSS polish that does not change brand rules.
- Refactor with unchanged architecture/behavior.
- Typo/copy correction that does not change positioning.
- Bug fix with no durable lesson.
- Dependency lockfile-only update with no dependency/version change.

Even then, if a watched file changed, review it and refresh the baseline after confirming memory remains correct.

## End-of-session protocol

For substantial work:

1. Run `npm run ai:status`.
2. Review `git diff` and identify durable changes.
3. Update the smallest relevant `.ai/` files.
4. Update `last_updated` in `state.yaml` when durable state actually changed.
5. Add a session note only when deeper historical context will be useful later.
6. Run `npm run ai:snapshot` after the semantic review.
7. Run `npm run ai:check`.
8. Run normal code checks (`npm run lint`, `npm run build`) when code changed.
9. Commit code + relevant memory + `.ai/baseline.json` together.

## Conflict handling

If memory and code disagree:
- do not make the validator pass by blindly editing whichever is easier,
- determine which represents the owner's current intent,
- update the stale side,
- add/update a decision record when the change reverses a durable choice.

## Security

Never place secrets or sensitive private information in:
- `.ai/` files,
- session notes,
- baselines,
- generated diagnostics.

The baseline contains hashes and repository-relative paths only; it does not store source-file contents.

Fingerprints use Git clean-filter-aware blob hashing when Git is available. The fallback normalizes CRLF to LF for watched UTF-8 text files. This prevents Windows checkout line endings from appearing as semantic project drift.

## Cross-platform fingerprints

Do not compare raw working-tree bytes for text files. Windows may check out CRLF while Git stores the equivalent LF blob. `core.mjs` therefore fingerprints files through `git hash-object --path=...` when possible and uses LF-normalized text as a non-Git fallback.

This makes the reviewed baseline portable between the owner's Windows environment and Linux CI.

## Why baseline drift fails the check

A watched source change can be perfectly valid without changing semantic memory. The failure simply forces an explicit review. After confirming the memory is still correct, `npm run ai:snapshot` records that review.

This makes forgetting memory maintenance harder while avoiding dangerous automatic rewriting of project meaning.
