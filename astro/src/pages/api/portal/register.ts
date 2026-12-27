// POST /api/portal/register — stores the request and e-mails the sign-in link. The answer is the
// same whether or not the address is already registered or blocked.
import type { APIRoute } from 'astro'
import { ALLOWED_ORIGIN } from '@/lib/origin'
import { requestAccess } from '@/portal/auth'
import { parseRegistration } from '@/portal/fields'
import { json } from '@/portal/http'
import { limited, portalMailer, sendLink } from '@/portal/link'

export const prerender = false

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const origin = request.headers.get('origin') || ''
  if (!ALLOWED_ORIGIN.test(origin)) return json({ ok: false, error: 'forbidden' }, 403)
  const raw = await request.text()
  if (raw.length > 8000) return json({ ok: false, error: 'too-large' }, 413)
  let body: Record<string, unknown>
  try { body = JSON.parse(raw) } catch { return json({ ok: false, error: 'bad-json' }, 400) }

  if (String(body.ns_hp_field ?? '')) return json({ ok: true }) // honeypot
  let ip = ''
  try { ip = clientAddress } catch { ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '' }
  if (ip && limited(ip)) return json({ ok: false, error: 'rate-limited' }, 429)

  const r = body.consent ? parseRegistration(body) : null
  if (!r) return json({ ok: false, error: 'invalid' }, 422)

  const transport = portalMailer()
  if (!transport) { console.error('portal: no mail transport configured'); return json({ ok: false, error: 'not-configured' }, 503) }

  try {
    if (await requestAccess(r)) await sendLink(transport, origin, r)
    return json({ ok: true })
  } catch (e) {
    console.error('portal: register failed', e)
    return json({ ok: false, error: 'failed' }, 502)
  }
}
