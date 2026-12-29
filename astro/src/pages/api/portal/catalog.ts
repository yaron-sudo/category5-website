// GET /api/portal/catalog — the file library, for signed-in portal users only.
import type { APIRoute } from 'astro'
import { portalUser } from '@/portal/auth'
import { json } from '@/portal/http'
import catalog from '@/portal/catalog.gen.json'

export const prerender = false

export const GET: APIRoute = async ({ cookies }) => {
  try {
    return (await portalUser(cookies)) ? json({ ok: true, ...catalog }) : json({ ok: false }, 401)
  } catch (e) {
    console.error('portal: catalog failed', e)
    return json({ ok: false }, 500)
  }
}
