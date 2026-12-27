// POST /api/portal/login {email} — a new sign-in link for an address that already registered. The
// answer is the same whether or not the address is known.
import type { APIRoute } from 'astro'
import { ALLOWED_ORIGIN } from '@/lib/origin'
import { requestLogin } from '@/portal/auth'
import { json } from '@/portal/http'
import { limited, portalMailer, sendLink } from '@/portal/link'

export const prerender = false

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const origin = request.headers.get('origin') || ''
  if (!ALLOWED_ORIGIN.test(origin)) return json({ ok: false, error: 'forbidden' }, 403)
  const raw = await request.text()
  if (raw.length > 2000) return json({ ok: false, error: 'too-large' }, 413)
  let email = ''
  try { email = String(JSON.parse(raw).email ?? '').trim().toLowerCase() } catch { return json({ ok: false, error: 'bad-json' }, 400) }
  let ip = ''
  try { ip = clientAddress } catch { ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '' }
  if (ip && limited(ip)) return json({ ok: false, error: 'rate-limited' }, 429)
  if (email.length > 200 || !/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(email)) return json({ ok: false, error: 'invalid' }, 422)

  const transport = portalMailer()
  if (!transport) { console.error('portal: no mail transport configured'); return json({ ok: false, error: 'not-configured' }, 503) }
  try {
    const r = await requestLogin(email)
    if (r) await sendLink(transport, origin, r)
    return json({ ok: true })
  } catch (e) {
    console.error('portal: login link failed', e)
    return json({ ok: false, error: 'failed' }, 502)
  }
}
