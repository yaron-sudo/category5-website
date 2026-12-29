// POST {token} — sign in with the e-mailed link. DELETE — sign out.
import type { APIRoute } from 'astro'
import { ALLOWED_ORIGIN } from '@/lib/origin'
import { enter, leave } from '@/portal/auth'
import { json } from '@/portal/http'

export const prerender = false
const sameSite = (request: Request) => ALLOWED_ORIGIN.test(request.headers.get('origin') || '')

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!sameSite(request)) return json({ ok: false, error: 'forbidden' }, 403)
  const raw = await request.text()
  if (raw.length > 8000) return json({ ok: false, error: 'too-large' }, 413)
  try {
    const token = String(JSON.parse(raw).token ?? '')
    return (await enter(token, cookies)) ? json({ ok: true }) : json({ ok: false, error: 'bad-link' }, 401)
  } catch (e) {
    console.error('portal: sign-in failed', e)
    return json({ ok: false, error: 'failed' }, 500)
  }
}

export const DELETE: APIRoute = ({ request, cookies }) => {
  if (!sameSite(request)) return json({ ok: false, error: 'forbidden' }, 403)
  leave(cookies)
  return json({ ok: true })
}
