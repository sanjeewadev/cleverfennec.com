# J.GLOW Makeup portfolio foundation

Owner-approved Chat 1, 2027-01-01. No page implementation or individual case study in this step.

## Content

- Name: J.GLOW Makeup
- Category: Beauty & online education
- Status: Client project
- Description: A premium digital learning experience bringing professional makeup artistry, online course purchases and protected video lessons together in one platform.
- Focus: E-commerce, online learning, protected video delivery.
- Live URL: https://jglowmakeup.com/
- Suggested preview canvas: soft blush `#F1DED8`, complementary to the brand. Review in context in Chat 2.
- No performance, sales, student counts, testimonials or guaranteed media security claims. No private source or protected course content linked.

## Authentic preview assets

Public signed-out website viewed 2027-01-01. Browser screenshots have no WordPress toolbar. Both captures are 1348 × 926 JPEG; cropped to 1333 × 833 to exclude scrollbar and lower viewport excess, converted to 1200 × 750 WebP. No generated imagery or synthetic mobile device render.

| File | Source | Dimensions |
| --- | --- | --- |
| public/images/work/jglow-makeup.webp | https://jglowmakeup.com/ | 1200 × 750 |
| public/images/work/jglow-lessons-desktop.webp | https://jglowmakeup.com/lessons/ | 1200 × 750 |

Mobile Lessons preview not captured: Chromium requested the genuine public Lessons page at 390 × 844 in a signed-out context, but the site returned a verification screen that did not resolve during the check. A genuine owner-supplied mobile screenshot can be added separately; never label the alternate desktop shot mobile. Confirm rights to public portfolio reproduction with client before production publication.

## Integration notes

Chat 2 implementation: `homepageProjects` contains Terrain and J.GLOW; `workProjects` contains Terrain, Forma and J.GLOW. The existing concept-only `selectedProjects`, case-study details and routes remain unchanged. J.GLOW's live-site destination opens in a new tab and has no case-study button. The Work hero retains the two-concept collage as concept highlights. The Work entry uses the authentic desktop Lessons screenshot as a landscape inset on a blush canvas; replace it with a genuine mobile screenshot if available in Chat 3. Chat 3 visual/runtime QA is complete for the current layout; client portfolio permission and owner review are still pending before publication.


## Chat 3 verification (2027-01-01)

- Fresh dev checkout, locked dependency install, full ESLint and Next.js production build (all static routes and TypeScript): passed.
- Local production rendering in Chromium: Home and Work at 1440, 1024, 768, 390 and 320 CSS px; correct project order, no horizontal overflow, J.GLOW preview images loaded and had alternative text.
- J.GLOW card and CTA use the live-site destination, new-tab target and noreferrer/noopener attributes; keyboard focus outlines verified. Existing Terrain and Forma case-study routes returned HTTP 200. Desktop Work hover responded; no JavaScript errors observed.
- Desktop and 390 px screenshots reviewed; the existing two-landscape composition is visually consistent and remains intentionally unchanged. No synthetic phone screenshot was introduced.
- No production publication was performed. The site verification screen prevented a fresh mobile Lessons capture; this is the remaining optional visual asset follow-up.
