# Clever Fennec Studio — AI Working Agreement

This repository owns its durable project memory. Chat history and model memory are secondary to the committed repository state.

## Required reading before substantial work

Read in this order:

1. `.ai/state.yaml` — compact current state.
2. `.ai/project.md` — identity, purpose and boundaries.
3. `.ai/rules.md` — non-negotiable working, brand and implementation rules.
4. `.ai/status.md` — current phase, completed work and immediate priority.
5. Task-relevant memory:
   - business/positioning: `.ai/business.md`
   - technical changes: `.ai/architecture.md`
   - durable choices: `.ai/decisions.md`
   - planning: `.ai/roadmap.md`
   - recurring problems/fixes: `.ai/lessons.md`

Use `.ai/README.md` when the memory system itself needs explanation. Read `.ai/maintenance.md` before changing the memory system or closing substantial work. Use `.ai/fresh-session-test.md` when auditing whether a zero-context AI can reconstruct the project correctly.

## Fresh-session bootstrap behavior

When entering this repository with no reliable prior context, do not immediately start implementation. After the required reading, establish a concise mental model covering:

- what Clever Fennec is and what it is not,
- the current business stage and public offers,
- portfolio truth/status,
- website progress and launch state,
- the correct Git branch policy,
- the current priority,
- important unresolved dependencies,
- assumptions that must not be invented.

If the repository says work is paused or the current priority is strategic/business work, do not automatically resume an older implementation roadmap.

## Source-of-truth hierarchy

When sources conflict, prefer:

1. Explicit instructions from the project owner in the current task.
2. Current repository code/configuration.
3. `.ai/state.yaml` and `.ai/status.md`.
4. Durable decisions in `.ai/decisions.md`.
5. Other `.ai/` knowledge files.
6. README/session history.
7. Prior chat memory or model assumptions.

Do not silently reverse a durable decision. If the owner intentionally changes one, update the decision record so future agents understand what changed and why.

## Working rules

- Active development happens on `dev`.
- Treat `main` as stable/production. Do not modify or merge into `main` unless explicitly instructed.
- Do not invent clients, results, testimonials, staff, credentials, awards, statistics or capabilities.
- Terrain Outdoor Co. and Forma Dental Studio are independent concepts, not commissioned client work.
- Keep the brand broader than the current website offer.
- Avoid unnecessary dependencies and architectural complexity.
- Preserve the approved brand identity unless explicitly revisited.
- Never place secrets, tokens, private keys, private customer data or sensitive private information in AI memory.

## Memory maintenance

Follow `.ai/maintenance.md`. At the start of substantial work, `npm run ai:status` is the preferred mechanical status check. Before considering memory-consistent work complete, review semantic changes, refresh the baseline with `npm run ai:snapshot`, then run `npm run ai:check`.


After substantial work, update only what actually changed:

- `.ai/status.md` — current progress, blockers, next priority.
- `.ai/state.yaml` — compact current-state fields.
- `.ai/decisions.md` — durable decisions or reversals.
- `.ai/architecture.md` — architecture, integrations, data flow, dependencies.
- `.ai/business.md` — validated offer, market or business-model changes.
- `.ai/roadmap.md` — priority/sequencing changes.
- `.ai/lessons.md` — reusable lessons only.
- `.ai/sessions/` — only for substantial sessions worth preserving.

Do not log every conversation. Distill durable knowledge.

## Verification

For code changes, normally run:

```sh
npm run lint
npm run build
```

Use browser, responsive and accessibility checks when visible or interactive behavior changes.

---

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
