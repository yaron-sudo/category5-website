// POST /api/portal/register — stores the request and e-mails the sign-in link. The answer is the
// same whether or not the address is already registered or blocked.
import type { APIRoute } from 'astro'
import { mailer } from '@/lib/mail'
import { ALLOWED_ORIGIN } from '@/lib/origin'
import { env } from '@/admin/env'
import { linkToken, releaseLink, requestAccess } from '@/portal/auth'
import { parseRegistration } from '@/portal/fields'
import { json } from '@/portal/http'

export const prerender = false

const hits = new Map<string, number[]>()
const limited = (ip: string) => {
  const now = Date.now()
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000)
  arr.push(now)
  hits.set(ip, arr)
  return arr.length > 5
}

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

  const transport = mailer(env('PORTAL_FROM') || env('CONTACT_FROM') || '"Category 5" <info@ethical-supplements.com>')
  if (!transport) { console.error('portal: no mail transport configured'); return json({ ok: false, error: 'not-configured' }, 503) }

  try {
    if (!(await requestAccess(r))) return json({ ok: true })
    // The token sits after "#": browsers never send that part to a server, so it stays out of logs.
    const link = `${origin}/portal#t=${await linkToken(r)}`
    try {
      await transport.send({
        to: r.email,
        from: transport.from,
        replyTo: env('CONTACT_TO') || 'info@ethical-supplements.com',
        subject: 'קישור כניסה לפורטל הקבצים של קטגוריה 5',
        text: `קישור הכניסה לפורטל הקבצים (תקף ל-72 שעות):\n${link}`,
        html: `<div dir="rtl" style="font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:1.6;color:#141414">
<p>קישור הכניסה לפורטל הקבצים (תקף ל-72 שעות):</p>
<p><a href="${link}" style="display:inline-block;padding:11px 22px;border:1px solid #141414;border-radius:4px;color:#141414;text-decoration:none">כניסה לפורטל</a></p></div>`,
      })
    } catch (e) {
      await releaseLink(r.email)
      throw e
    }
    return json({ ok: true })
  } catch (e) {
    console.error('portal: register failed', e)
    return json({ ok: false, error: 'failed' }, 502)
  }
}
