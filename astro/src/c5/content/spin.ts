// "סובבו את המוצר": 360° views made of pre-rendered frames.
// Drop <set>-00.webp … <set>-NN.webp (00 = front, evenly spaced, one full turn) into
// public/assets/products/360/<product slug>/ and the product page gets the button by itself;
// any number of frames works. scripts/make-thumbs.mjs writes the 800 / 1000px copies that are served;
// the originals (full) are fetched one at a time, for the angle being enlarged.
import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const PUBLIC = [resolve(process.cwd(), 'public'), resolve(process.cwd(), 'astro/public')].find((d) => existsSync(d)) ?? 'public'
export interface SpinSet { id: 'jar' | 'carton'; count: number; small: string; large: string; full: string }

export function spinSets(slug: string): SpinSet[] {
  // new frames of a product go into <slug>-v2, -v3…: a new address, because browsers keep the old pictures for weeks
  let v = 1
  while (existsSync(resolve(PUBLIC, `assets/products/360/${slug}-v${v + 1}`))) v++
  const base = `/assets/products/360/${slug}${v > 1 ? `-v${v}` : ''}`
  const dir = resolve(PUBLIC, base.slice(1))
  if (!existsSync(dir)) return []
  const files = new Set(readdirSync(dir))
  const url = (id: string, w: number) => (existsSync(resolve(PUBLIC, `thumbs${base}/${id}-00-${w}.webp`)) ? `/thumbs${base}/${id}-{n}-${w}.webp` : `${base}/${id}-{n}.webp`)
  return (['jar', 'carton'] as const).flatMap((id) => {
    let count = 0
    while (files.has(`${id}-${String(count).padStart(2, '0')}.webp`)) count++
    return count >= 12 ? [{ id, count, small: url(id, 800), large: url(id, 1000), full: `${base}/${id}-{n}.webp` }] : []
  })
}
