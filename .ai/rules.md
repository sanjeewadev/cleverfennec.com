# Project Rules

## Git

- `main` = stable/production branch.
- `dev` = normal active-development branch.
- Do not merge or modify `main` without explicit approval.
- Keep changes scoped to the requested task.

## Truthfulness

Never invent clients, testimonials, measured outcomes, revenue, staff, offices, awards, credentials, partnerships or integrations. Terrain and Forma remain independent concepts unless their real status changes.

## Brand

Palette:
- Fennec Orange `#FF6B24`
- Warm Ivory `#F7F5F0`
- Charcoal `#171717`
- Warm Stone `#E9E4DC`
- White `#FFFFFF`

Typography:
- Manrope headings/display throughout the site; owner-approved editorial homepage hero may use locally hosted Syne ExtraBold exclusively for its display headline.
- DM Sans body/navigation.

Direction: premium, warm, minimal, editorial, professional, human, spacious, intelligent rather than futuristic.

Avoid generic AI visuals, excessive gradients, glassmorphism, excessive rounded cards, purposeless animation, fake dashboards/data and visual noise.

## Logo

Approved mark: minimalist right-facing fennec silhouette with a large dominant orange ear, connected right-facing muzzle/neck, and a small detached rear ear. Do not casually redesign it.

Canonical assets:
- `public/brand/clever-fennec-studio.svg`
- `public/brand/fennec-mark.svg`
- `src/app/icon.svg`

## Technology

- Next.js 16.5.1
- React 19.3.1
- TypeScript
- App Router
- CSS Modules
- self-hosted fonts
- no Tailwind dependency

Avoid new dependencies when native/platform capabilities are enough. Preserve and follow the Next.js-generated blocks in root `AGENTS.md`.

## Contact and data

Current contact behavior is email-draft based: no backend, database or automatic submission. The canonical studio address is `contact@cleverfennec.com`; `CONTACT_EMAIL` may override it only for another verified studio inbox.

## Launch

Until launch prep is complete, keep indexing disabled. Final canonical/social metadata, production verification, image rights and the Forma demo destination remain launch concerns.

## Quality

For meaningful code changes run lint/build, test affected interactions, check responsive behavior and accessibility as appropriate, and do not present synthetic local metrics as production performance.
