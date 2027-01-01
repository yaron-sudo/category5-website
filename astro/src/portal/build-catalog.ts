// Build-time: the portal's file library. Loaded by scripts/portal-catalog.mjs.
//   * only products already in the new design (newPack);
//   * product photos = exactly what the product page shows now (image + gallery), so the portal
//     updates with the site;
//   * extra files (print renders, PDFs…) = whatever sits in astro/portal-files/<product-slug>/
//     or portal-files/brand/ — served only to signed-in users;
//   * the logo.
import { existsSync, readdirSync, statSync } from 'node:fs'
import { join, resolve, extname } from 'node:path'
import sharp from 'sharp'
import { getCatalog } from '@/c5/content/catalog'
import { buildSearchDocs, SEARCH_SYNONYMS, SEARCH_BLOCKED } from '@/c5/search/index'
import { SERIES } from '@/c5/data'

const PUBLIC = resolve(process.cwd(), 'public')
const PRIVATE = resolve(process.cwd(), 'portal-files')
const RASTER = /^(webp|png|jpe?g)$/

export interface PortalFile { name: string; url: string; ext: string; bytes: number; width?: number; height?: number; image: boolean }

async function publicFile(url: string, base: string): Promise<PortalFile | null> {
  const path = join(PUBLIC, decodeURIComponent(url.split('?')[0]))
  if (!existsSync(path)) { console.warn(`[portal] missing file: ${url}`); return null }
  const ext = extname(path).slice(1).toLowerCase()
  const raster = RASTER.test(ext)
  const meta = raster ? await sharp(path).metadata() : undefined
  return { name: base, url, ext, bytes: statSync(path).size, width: meta?.width, height: meta?.height, image: raster }
}

const privateNames: string[] = []
async function privateFiles(folder: string, keep = (_name: string) => true): Promise<PortalFile[]> {
  const dir = join(PRIVATE, folder)
  if (!existsSync(dir)) return []
  return Promise.all(readdirSync(dir).filter((n) => !n.startsWith('.') && keep(n) && statSync(join(dir, n)).isFile()).sort().map(async (n) => {
    privateNames.push(`${folder}/${n}`)
    const ext = extname(n).slice(1).toLowerCase()
    // Pictures (label images…) get the same preview and PNG / JPG buttons as the product photos.
    const raster = RASTER.test(ext)
    const meta = raster ? await sharp(join(dir, n)).metadata() : undefined
    return { name: n.slice(0, -(ext.length + 1)) || n, url: `/api/portal/file?f=${encodeURIComponent(`${folder}/${n}`)}`, ext, bytes: statSync(join(dir, n)).size, width: meta?.width, height: meta?.height, image: raster }
  }))
}

export async function buildPortalCatalog() {
  const docs = new Map((await buildSearchDocs('he')).filter((d) => d.kind === 'product').map((d) => [d.id, d]))
  const products = []
  for (const p of await getCatalog()) {
    // Only products already in the new design (NEW_PACK in c5/content/overrides.ts).
    if (!p.newPack) continue
    const photos = [p.image, ...(p.gallery ?? [])].filter((u): u is string => !!u && u.startsWith('/'))
    const files = (await Promise.all(photos.map((u, i) => publicFile(u, `category5_${p.slug}_${i + 1}`)))).filter((f): f is PortalFile => !!f)
    // Client's rule: print files (PDF) are not offered for download; they stay in the folder, unlisted and unserved.
    files.push(...await privateFiles(p.slug, (n) => !/\.pdf$/i.test(n)))
    const d = docs.get(p.slug)
    if (!d || !files.length) continue
    products.push({ slug: p.slug, title: p.title, series: p.series, thumb: d.thumb ?? d.image, fields: d.fields, files })
  }
  const order = SERIES.map((s) => s.slug as string)
  products.sort((a, b) => order.indexOf(a.series) - order.indexOf(b.series) || a.title.localeCompare(b.title, 'he'))
  const brand = (await Promise.all(['/assets/logo/category5-logo.svg', '/assets/logo/category5-logo.png'].map((u) => publicFile(u, 'category5_logo'))))
    .filter((f): f is PortalFile => !!f)
  brand.push(...await privateFiles('brand'))
  // The client's own files, never converted: the PNG as received, the PDF page as cut from their PDF.
  const icons = await Promise.all(SERIES.map(async (s) => {
    const base = `category5_icon_${s.slug}`
    const files = (await Promise.all(['png', 'pdf'].map((ext) => publicFile(`/assets/portal-icons/${base}.${ext}`, base)))).filter((f): f is PortalFile => !!f)
    return { slug: `icon-${s.slug}`, title: s.name, thumb: `/assets/portal-icons/${base}.png`, files }
  }))
  return { series: SERIES.map((s) => ({ slug: s.slug, name: s.name, color: s.color })), products, icons, brand, synonyms: SEARCH_SYNONYMS, blocked: SEARCH_BLOCKED, private: privateNames }
}
