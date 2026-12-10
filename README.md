# Clever Fennec Studio

Independent digital studio website. Built with Next.js App Router, React and TypeScript.

## Development

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Check changes with `npm run lint` and `npm run build`.

## Foundation

- `src/app/`: route layouts, homepage and global design tokens
- `src/components/layout/`: shared responsive navigation
- `src/components/home/`: homepage sections, including the signature hero
- `public/images/`: locally hosted visual assets
- `src/components/ui/`: reusable link buttons and arrow
- `src/lib/site.ts`: centralized brand and navigation settings
- `src/app/fonts/`: self-hosted Latin variable fonts (SIL Open Font License;
  sourced from Fontsource packages for Manrope and DM Sans)

The studio uses warm ivory, vivid orange, charcoal and stone neutrals, with Manrope
for display typography and DM Sans for reading. CSS Modules handle component styles;
global CSS defines colors, type, spacing and accessible defaults.

The signature homepage hero is implemented. Remaining homepage sections are
previews; their working anchors will be retained or expanded as the site is built. The wordmark and favicon
are temporary, and search engine indexing is disabled until launch. Confirm
contact details and remove the development copy and indexing restriction before launch.

## Hero artwork

`public/images/fennec-study-01.webp` is an original generated studio concept:
abstract orange ceramic fennec sculpture, seamless warm ivory backdrop, soft
side light, restrained editorial art direction. It is decorative brand artwork,
not the final logo or a photograph of a real studio object. The WebP is optimized
for web delivery and displayed with Next Image and responsive source sizes.

## Selected work and services

The homepage showcases two existing, self-initiated website concepts: Terrain
Outdoor Co. (outdoor services) and Forma Dental Studio (dentistry). The preview
WebPs are actual 1440 × 900 browser captures of the project source, resized to
1200 × 750 for display. The exact original hero photos were restored in the
capture environment because the local Next.js remote-image optimizer could not
resolve their hosts. No project page design or content was fabricated.

- Terrain: https://github.com/templates-sanjeewa-dev/template.Landscaping-Hardscaping---Pool-Maintenance001
  (live demo from the existing portfolio data; HTTP 200 at capture).
- Forma: https://github.com/templates-sanjeewa-dev/template-dental-forma-dental-studio/tree/dev
  (source link until an approved live demo URL is available).

Review source photo licensing/permissions before public launch. Neither concept
is represented as a commissioned client project. Project and service content is
centralized in `src/lib/home-content.ts`.
