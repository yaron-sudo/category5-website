import { readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import vercel from '@astrojs/vercel/serverless'
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Load astro/.env into process.env so the Sanity client (which may need a read
// token for a private dataset) works in both `dev` and `build`. Dotenv-free.
const envPath = fileURLToPath(new URL('./.env', import.meta.url))
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
}

// Static content site (zero JS by default). Reads the public Sanity dataset at
// build time — no token needed. Vercel reads the adapter's `.vercel/output`.
// Canonical production origin. Override per-environment with SITE_URL so
// canonical tags + sitemap point at the real launch domain.
const SITE = process.env.SITE_URL || 'https://www.ethical-supplements.com'

// ---- Visual editing / live preview (Sanity Presentation tool) --------------
// Production stays fully static. A PREVIEW deployment sets
// PUBLIC_SANITY_VISUAL_EDITING_ENABLED=true, which flips the site to SSR
// (every request re-reads Sanity, so editors see drafts instantly) and turns
// on stega + click-to-edit overlays (see src/lib/sanity.ts and Base.astro).
const VISUAL_EDITING = process.env.PUBLIC_SANITY_VISUAL_EDITING_ENABLED === 'true'

// Production is "hybrid": every page is prerendered (static HTML), and only
// routes that opt out (`export const prerender = false`, e.g. /api/contact —
// the contact-form mailer) run as Vercel serverless functions.
export default defineConfig({
  site: SITE,
  output: VISUAL_EDITING ? 'server' : 'hybrid',
  // portal-files/: the portal's private downloads, read at runtime by api/portal/file.ts.
  adapter: vercel({ includeFiles: readdirSync(new URL('./portal-files', import.meta.url), { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => `./${relative(fileURLToPath(new URL('.', import.meta.url)), join(e.parentPath, e.name))}`) }),
  // URLs without trailing slash everywhere (vercel.json trailingSlash:false does
  // the redirect; this keeps the sitemap/canonicals identical to the served URLs).
  trailingSlash: 'never',
  // Rejects cross-origin form posts on every on-demand route (defence in depth: the admin middleware also checks Origin).
  security: { checkOrigin: true },
  build: { format: 'directory' },
  // The cookie text lives in the privacy policy (section "עוגיות וטכנולוגיות לאיסוף מידע").
  redirects: { '/cookies': '/legal/privacy', '/legal/cookies': '/legal/privacy' },
  // Sitemap: indexable pages only. The site search (in every language) and the catalogue flip-book are noindex,
  // /cookies is a redirect and a 404 page never belongs in a sitemap.
  // Product pages also list their product photo as an image-sitemap entry (<image:image>), so
  // Google Images associates the photo with the page and search results can show it as the
  // thumbnail. The photo is read from the page the build just wrote (data-pp-main, ProductPage.astro).
  integrations: [sitemap({
    filter: (page) => { const path = new URL(page).pathname.replace(/\/$/, ''); return !/^(\/(en|ar|ru))?\/(search|cookies|404|catalog)$/.test(path) && !/^\/portal(\/|$)/.test(path) && !/^\/admin(\/|$)/.test(path) },
    serialize(item) {
      const slug = new URL(item.url).pathname.match(/^\/products\/([^/]+)\/?$/)?.[1]
      if (slug) {
        try {
          const html = readFileSync(fileURLToPath(new URL(`./.vercel/output/static/products/${slug}/index.html`, import.meta.url)), 'utf8')
          const src = html.match(/<img data-pp-main src="([^"]+)"/)?.[1]
          const title = html.match(/<img data-pp-main src="[^"]+" alt="([^"]*)"/)?.[1]
          if (src) item.img = [{ url: new URL(src, SITE).href, title }, { url: `${SITE}/og/products/${slug}.jpg`, title }]
        } catch { /* page not found: no image entry */ }
      }
      return item
    },
  })],
})
