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
- `src/components/ui/`: reusable link buttons and arrow
- `src/lib/site.ts`: centralized brand and navigation settings
- `src/app/fonts/`: self-hosted Latin variable fonts (SIL Open Font License;
  sourced from Fontsource packages for Manrope and DM Sans)

The studio uses warm ivory, vivid orange, charcoal and stone neutrals, with Manrope
for display typography and DM Sans for reading. CSS Modules handle component styles;
global CSS defines colors, type, spacing and accessible defaults.

The homepage is a development preview. Its working section anchors will be
replaced or expanded as the actual homepage is built. The wordmark and favicon
are temporary, and search engine indexing is disabled until launch. Confirm
contact details and remove the development copy and indexing restriction before launch.
