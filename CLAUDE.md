# Category 5 website — rules for Claude Code

Read `BRIEF.md` first. It is the single source of truth. `mockups/` are the visual reference (HTML/CSS/JS); `assets/` are the only images, icons, logo and fonts to use.

Hard rules:
- Build exactly what BRIEF.md says. Do not add sections, copy, badges, FAQs, maps, trust rows or any element that is not in the brief.
- Where content or an image is missing, render a grey area (`#e9e9e7`) labelled "באנר" / "אימג׳" or the placeholder text given in the brief. Never invent text.
- All text is `#141414`. Only the series icons/squares carry the series colours.
- One font: Noto Sans Hebrew (assets/fonts). Body 17px/400, h3 20px/400, h1/h2 22px/600.
- Buttons: white, 1px black border, black text, 4px radius; hover inverts to black (soft buttons hover to `#efeeea`).
- Never crop, recolour or edit product images or banners.
- Motion: copy `mockups/site.js` + the motion rules in `mockups/site.css` (easing `cubic-bezier(.22,.61,.36,1)`, fail-safe reveal, reduced-motion respected).
- RTL Hebrew first; keep an i18n layer ready for English.
- Glossary terms anywhere on the site link to `/glossary#<id>`.

## Procedure: a product page gets the new design → the partners portal gets its files

In the same change as the product page:
1. Add the slug to `NEW_PACK` (`astro/src/c5/content/overrides.ts`). The portal (`/portal`) takes its product list and photos from it at build time (`astro/src/portal/build-catalog.ts`).
2. Extra files the client hands over for that product (print files etc.) go unchanged into `astro/portal-files/<slug>/`.
3. Run `node scripts/portal-catalog.mjs` in `astro/` and check that the product and every one of its photos are listed in `src/portal/catalog.gen.json`.
4. In the report to the user, say what was added to the portal.

Client files are served as received: never recolour, crop or convert them in the repository.
