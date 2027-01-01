# Technical Architecture

## Runtime and framework

- Next.js `16.5.1`
- React/React DOM `19.3.1`
- TypeScript `^5`
- App Router
- ESLint `^10`
- CSS Modules
- no Tailwind

Scripts: `dev`, `dev:clean`, `build`, `start`, `lint`.

`dev:clean` removes `.next/dev` before starting Next.js because a prior Windows session showed stale/inconsistent styles after pulling changes.

## Key structure

- `src/app/` — routes, metadata, page modules, global CSS, local fonts.
- `src/components/layout/` — header/footer/navigation.
- `src/components/home/` — homepage sections.
- `src/components/pages/` — shared inner-page/case-study/industry structures.
- `src/components/work/` — reusable project presentation.
- `src/components/contact/` — project enquiry UI.
- `src/components/ui/` — brand/UI primitives.
- `src/lib/` — site configuration and structured content.
- `public/brand/` — approved vector identity.
- `public/images/` — local visual assets.

## Routes

`/`, `/services`, `/work`, `/work/terrain-outdoor-co`, `/work/forma-dental-studio`, `/industries`, `/industries/landscaping`, `/industries/dental`, `/about`, `/contact`.

Unknown routes currently use the default Next.js 404.

## Data/content

`src/lib/site.ts` holds routes/navigation. `src/lib/home-content.ts` holds projects/services/industries/process. Dedicated `src/lib/` modules hold service/project/industry details. Prefer changing structured sources over duplicating content. J.GLOW client-project details and its two local desktop previews live in the separate `jglowProject` export in `src/lib/home-content.ts`. `homepageProjects` features Terrain and J.GLOW, while `workProjects` contains Terrain, Forma and J.GLOW. The existing `selectedProjects` and `Project` type stay concept-only for case-study routes and lookups. The Home and Work views distinguish client links from internal case studies; Work uses a landscape Lessons inset rather than a synthetic phone shot. No case-study route exists for J.GLOW.

## Assets/rendering

Static marketing pages are prerendered where practical. Fonts are self-hosted Manrope and DM Sans. Project imagery is local and uses Next Image where appropriate. The Organic Editorial homepage hero uses a scoped, locally hosted Syne Latin WOFF2 (OFL), a semantic H1, an asymmetric CSS grid that stacks on narrower screens, and an isolated decorative orange CSS form. The former ribbon WebPs under `public/images/hero/` are retained but no longer requested. The layout is static until the separately approved motion stage; no client-side dependency or external asset is needed. Header, global fonts and later homepage sections remain unchanged.

## Metadata/indexing

Root metadata is in `src/app/layout.tsx`. Current robots directive is intentionally `index: false, follow: false` until launch.

## Contact flow

Client-side project brief prepares an encoded email draft with validation, mailto handoff and clipboard support. There is no server submission endpoint, database or mail API. `CONTACT_EMAIL` configures the destination with `contact@cleverfennec.com` as the canonical fallback.

## Deployment state

Production deployment is not complete. Do not infer a hosting provider, analytics platform, CMS, database or mail API unless later added and documented.
## AI memory tooling

Repository-owned AI memory is implemented with plain Markdown/YAML plus dependency-free Node scripts in `scripts/ai-memory/`.

Commands:
- `npm run ai:status` — read-only state summary.
- `npm run ai:check` — required-file, state, source-fact, route and baseline validation.
- `npm run ai:snapshot` — creates `.ai/baseline.json` after semantic review; refuses `main` by default.
- `npm run ai:session -- "Title"` — creates an optional dated session template.

`.ai/baseline.json` fingerprints selected source, memory and memory-tooling files using Git-clean-equivalent blob SHA-1 and records the App Router page inventory. The implementation prefers `git hash-object --path=...` so CRLF/LF checkout differences do not create false drift between Windows and Linux. Its purpose is drift detection, not security.

`.github/workflows/ai-memory.yml` runs the validator on relevant pull requests and pushes to `dev`. The workflow needs no `npm ci` because the memory validator uses only Node built-ins.

Semantic business/architecture decisions are never inferred and rewritten automatically from a diff. Scripts detect drift; an owner/AI review decides meaning.


## Fresh-session acceptance

`.ai/fresh-session-test.md` defines the semantic onboarding assertions a zero-context AI should satisfy. It complements mechanical validation; it is not a substitute for `ai:check`.

Owner decision: Industries is parked, not deleted. Removed from shared header/mobile/footer navigation; temporary redirects send /industries and its descendants to /services. Existing industry source, assets, route inventory and market research remain intact. Do not restore or redesign without owner approval. Runtime redirect/navigation checks pending.


## Shared smart floating navigation

`src/components/layout/header.tsx` retains a single client-side header and its existing mobile overlay. The `scroll-navigation.ts` pure state helper classifies top, hidden and floating modes with a small directional threshold and clamps overscroll. A passive scroll listener batches updates with `requestAnimationFrame` and reinitializes on pathname change. CSS Modules progressively apply sticky positioning and state-dependent transforms/capsule styling only after JavaScript initializes, so the server/no-JavaScript header remains in normal flow. The existing menu state pins a visible header while open; keyboard focus can reveal it while hidden. No new library or global layout change. Live runtime QA for this foundation is pending.
