# Clever Fennec Studio

Independent digital & technology studio website, currently focused on website services. Built with Next.js App Router, React and TypeScript.

## Development

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Check changes with `npm run lint` and `npm run build`.

### Recover from inconsistent development styles after pulling changes

Stop the running dev server with Ctrl+C, pull the latest branch, and run
`npm run dev:clean`. This removes only the generated `.next/dev` directory and
starts Next.js again. Hard-refresh the browser (Ctrl+F5 on Windows) or open a new
private window. If necessary, stop the server and remove the whole generated
`.next` directory, then start it again. No source files or dependencies need
to be deleted.

Turbopack's persistent filesystem cache is disabled for development only as a
precaution during iterative redesigns. Production build caching is unchanged.
A clean Linux dev run and a sequential pre-V2 to V2 Git checkout rendered
correctly; the exact reported Windows stale-styles condition was not reproduced.

## Foundation

- `src/app/`: route layouts, homepage, dedicated pages and global design tokens
- `src/components/pages/`: shared page shell, breadcrumbs, enquiry callout and starter detail layouts
- `src/components/work/`: shared project grid for homepage and work page
- `src/components/layout/`: shared responsive navigation
- `src/components/home/`: homepage sections, including the signature hero
- `public/images/`: locally hosted visual assets
- `src/components/ui/`: reusable brand assets, link buttons and arrow
- `public/brand/`: approved fennec mark and outlined studio lockup (SVG)
- `src/lib/site.ts`: centralized brand and navigation settings
- `src/app/fonts/`: self-hosted Latin variable fonts (SIL Open Font License;
  sourced from Fontsource packages for Manrope and DM Sans)

The studio uses warm ivory, vivid orange, charcoal and stone neutrals, with Manrope
for display typography and DM Sans for reading. CSS Modules handle component styles;
global CSS defines colors, type, spacing and accessible defaults.

The complete homepage includes a signature hero, selected work, services,
industries, studio introduction, process, enquiry section and footer. The
approved fennec identity appears in the header, footer and studio signature.
Search engine indexing remains disabled until launch.
Confirm the contact destination, photo permissions and brand clearance, then
remove the indexing restriction before public launch.

## Multi-page architecture (full site / chat 1)

All routes use the existing root layout, brand tokens, header and footer.

| Route | Purpose |
| --- | --- |
| `/` | Homepage |
| `/services` | Service overview |
| `/work` | Studio concept gallery |
| `/work/terrain-outdoor-co` | Terrain concept |
| `/work/forma-dental-studio` | Forma concept |
| `/industries` | Industry overview |
| `/industries/landscaping` | Landscaping & outdoor services |
| `/industries/dental` | Dental & healthcare practices |
| `/about` | Founder and working approach |
| `/contact` | Email-based project enquiries |

The five main pages and four detail pages started as usable starter content.
The Services page was expanded in chat 2, the Work gallery in chat 3 and the
two project case studies in chat 4. The Industries overview was expanded in
chat 5, the individual industry pages in chat 6, the About page in chat 7 and the Contact page in chat 8. Later stages will complete launch preparation. Route names are centralized in
`src/lib/site.ts`. Project and industry pages share data-driven components, with
explicit static route entries for the approved concepts. Unknown paths use the
Next.js default 404. Internal links use Next Link for route transitions; the
skip link, process anchor, back-to-top and mailto links remain normal anchors.
The header indicates the current section, including nested detail routes.
All dedicated pages have a unique title, description and breadcrumbs. The
existing noindex setting stays enabled. The contact page prepares email drafts locally; it has no submission backend.

## Services page (full site / chat 2)

`/services` uses the shared page shell and the three existing service offerings,
with an in-page service index, audience fit, example deliverables, aims,
portfolio link, project process, native FAQ disclosures and a contact CTA.
Service-specific content lives in `src/lib/service-details.ts` and is keyed by
the service IDs in `src/lib/home-content.ts`. Pricing, timelines, hosting,
content management and support are agreed project by project; the page makes
no fixed-price or ranking guarantees. No client-side scripting, external asset
or new dependency is needed for the service index or FAQs.

## Work gallery (full site / chat 3)

The dedicated `/work` page displays reusable editorial portfolio projects
using the existing, locally hosted homepage captures. Each project includes
its industry, concept status, design focus, detail-page link and distinct
live-demo or source link. The list and count are data-driven from
`src/lib/home-content.ts`; the homepage retains its smaller project grid.
The entries are independent studio concepts, not commissioned client work.
The detail pages were expanded in chat 4. No new external assets, filtering
scripts or dependencies were introduced for the gallery.

## Project case studies (full site / chat 4)

Both project detail routes share `src/components/pages/project-page.tsx` and
typed project-specific content in `src/lib/project-details.ts`. The cases
explain the design brief, intended audience, scope, design decisions and
enquiry or visit-planning experience. They identify these as independent
concepts and distinguish prototypes from live services, without claiming
client outcomes or measured performance.

The four new WebP images are browser viewport captures from the original,
locally run concept source repositories (Terrain contact page at
`8b5faf2`; Forma appointment page at `dfd8b72`). They show the actual empty
interfaces without entering personal information. Desktop captures are
1440 × 1100 resized to 1200 × 917; mobile excerpts are 390 × 844, scrolled
to the interaction. Only generated Next development indicators were hidden
for capture. There is no simulated or generated project artwork. The original
homepage previews are unchanged. Existing links are retained: Terrain live
demo and Forma project source, pending an approved Forma live demo.

## Industries overview (full site / chat 5)

`/industries` explains the studio's initial market focus and links each
industry to its detail page and relevant independent concept case study.
The reusable overview card renders data from `src/lib/home-content.ts` and
typed industry-specific copy in `src/lib/industry-details.ts`. Both industry
entries show audience examples and three website needs. The overview makes
clear that the focus is not exclusive; other businesses can enquire.
The individual industry detail pages were expanded in chat 6.
No additional industry, client claim, asset or dependency was introduced.

## Individual industry landing pages (full site / chat 6)

The landscaping and dental landing pages share a responsive component in
`src/components/pages/industry-page.tsx` and industry-specific copy in
`src/lib/industry-landing.ts`. Each includes a targeted introduction, audience
examples, an independent concept preview, possible website features, a visitor
journey, new-site and redesign starting points, native FAQ disclosures, and
a contact CTA. Titles and descriptions are unique to each industry. Existing
concept images and case-study links are reused; no additional assets or
dependencies are needed. Scope is agreed per project. The dental page does not
offer medical advice, clinical data collection, or live booking; any integration
must be assessed and approved by the practice. Indexing remains disabled.

## About page (full site / chat 7)

The About page presents the studio as an independent, founder-led business with
a personal introduction from Sanjeewa Vipula Kumara, the current website-service
focus, design principles, collaboration expectations, the existing four-stage
process, links to the concept portfolio and services, and a project enquiry CTA.
The founder section now uses Sanjeewa's real portrait stored locally at
`public/images/founder/sanjeewa-vipula-kumara.webp` and includes a subtle link
to the separate personal/professional portfolio at `sanjeewa.dev`. The About
page therefore does not depend on the personal portfolio for its founder image. No client counts, testimonials, team-size
claims or additional services were introduced.

## Brand artwork

The two-path fennec silhouette is a clean vector reconstruction of the approved
right-facing concept. The horizontal lockup uses outlined Manrope and DM Sans
letterforms, so it does not depend on installed fonts. The mark, lockup and
`src/app/icon.svg` share the same path coordinates and brand orange. Keep these
three SVGs synchronized when changing the brand assets. The outlined wordmark
uses the same OFL fonts documented above.

## Hero artwork

The V2 homepage hero uses a high-contrast editorial brand poster composed in CSS.
Its ivory fennec silhouette uses the canonical `public/brand/fennec-mark.svg` as
a mask, keeping the artwork synchronized with the approved logo. The poster is
decorative; the headline, service positioning and calls to action are normal
accessible HTML. No new image, font, animation dependency or external request
was introduced. The V1 ceramic study remains available in
`public/images/fennec-study-01.webp` but is no longer requested by the homepage.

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

## Project enquiries (full site / chat 8)

The canonical public studio email is `contact@cleverfennec.com`.
`CONTACT_EMAIL` may override it in `.env.local` or the hosting environment
only when another verified studio inbox is intentionally required. The configured
public address is passed from the server to the contact form and remains
consistent across the homepage, footer and contact page.

The Contact page has a responsive project brief form with name, email, optional
business/current website, service, optional timeline and a project description.
Native validation and trimmed-text checks protect against incomplete drafts.
The primary action is explicitly labelled “Prepare email draft” so visitors are
not led to believe the website submits the form. The browser prepares an encoded
email draft with a fixed subject. Visitors can
review the details, open their email app or copy the message into webmail. The
homepage contact CTA links to this page; direct email links remain available.
The draft builder has a no-JavaScript email fallback. It does not submit or store
form contents, use an API, or claim a message has been sent. Sending happens
in the visitor's email application. No real email delivery is tested without
authorisation. A server-backed form and spam protection may be added after
a mail provider/hosting platform is chosen; no database, paid API or new
dependency is required for this version.

## Homepage quality review

The homepage remains statically prerendered, with self-hosted fonts and local
responsive images. The hero uses the locally hosted vector mark; project images use
native lazy loading through Next Image. The header logo loads eagerly, and
mobile navigation remains available with JavaScript disabled. No animation,
analytics, form or CMS
dependency is needed for the homepage.

Before changing the design, check the following against the production build
(`npm run lint`, `npm run build`, then `npm start`):

- At 320px, typical phone widths, 700–900px tablets and wide desktop widths,
  check the headline, artwork, project cards, navigation and footer for overflow.
- Use Tab and Enter to follow the skip link and section links; the section
  should receive focus. On mobile, Escape closes the menu and returns focus
  to its button. Selecting a page closes the menu and navigates to the destination.
- Check enlarged text, reduced-motion preference, link contrast and focus
  indicators. Automated accessibility tests supplement, not replace, manual review.
- Follow the industry and project detail links, then verify that the live Terrain demo
  and the Forma source link have the expected destinations. Test enquiry
  links without sending a message.
- Confirm the optimized image responses, metadata and absence of browser
  runtime errors. Measure real-world performance again on the deployed host.

### V2 final verification

The December 11, 2026 production-build review included 20 viewport widths from
320 to 1920 CSS pixels, text enlarged to 200% at five representative widths,
keyboard/anchor navigation, reduced motion, the no-JavaScript mobile menu, and
axe WCAG 2.0/2.1 A/AA automated checks at 390 and 1440 pixels (including an open
mobile menu). No horizontal overflow, automated violations, browser runtime
errors or failed local resource requests were observed. The enquiry URL and draft
were checked without sending an email. The Terrain live demo returned HTTP 200;
the Forma source repository's dev branch was confirmed to exist.

A three-run cold-cache Chromium mobile test against the local production server
(390 × 844, 4× CPU slowdown, 150 ms latency, 1.6 Mbps download, 0.75 Mbps upload)
produced median FCP/LCP of 1.084 s and observed CLS of 0 during the initial load.
Total transfer was about 281 KB, with no third-party resource requests. These are
synthetic development measurements, not Lighthouse scores or real-user metrics.
Repeat performance and accessibility checks on the final deployed host.

## Launch checklist

This development version is intentionally not a public-launch configuration.

- Confirm the approved logo and brand name are cleared for commercial use.
- Verify rights to the source photographs in both project previews.
- Confirm `contact@cleverfennec.com` is working on the final host; configure
  `CONTACT_EMAIL` only if another verified studio inbox is intentionally used.
- Replace Forma's source link with its approved public demo URL when available.
- Add final canonical URL, social sharing image and sitemap for the verified
  domain. Remove the `robots: { index: false, follow: false }` setting from
  `src/app/layout.tsx` only when the public site is ready to be indexed.
- Check deployment over HTTPS, link destinations and real enquiry delivery
  before merging to the production branch.
