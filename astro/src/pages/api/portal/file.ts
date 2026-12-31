// GET /api/portal/file?f=<product>/<file> — files from astro/portal-files/ (not public), for
// signed-in users. Only names listed in the generated catalog are served.
import { createReadStream, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { Readable } from 'node:stream'
import type { APIRoute } from 'astro'
import { portalUser } from '@/portal/auth'
import { json } from '@/portal/http'
import catalog from '@/portal/catalog.gen.json'

export const prerender = false

const allowed = new Set<string>((catalog.private as string[]) ?? [])
// Pictures are shown in the portal's preview box, so they need their real type.
const TYPES: Record<string, string> = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }
const root = () => [resolve(process.cwd(), 'portal-files'), resolve(process.cwd(), 'astro/portal-files')].find((d) => existsSync(d))

export const GET: APIRoute = async ({ url, cookies }) => {
  if (!(await portalUser(cookies))) return json({ ok: false }, 401)
  const f = url.searchParams.get('f') ?? ''
  const dir = root()
  if (!allowed.has(f) || !dir || !existsSync(join(dir, f))) return json({ ok: false }, 404)
  // Streamed: files may be larger than a serverless function's buffered-response limit.
  return new Response(Readable.toWeb(createReadStream(join(dir, f))) as ReadableStream, {
    headers: {
      'Content-Type': TYPES[f.split('.').pop()!.toLowerCase()] ?? 'application/octet-stream',
      'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(f.split('/').pop()!)}`,
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}
