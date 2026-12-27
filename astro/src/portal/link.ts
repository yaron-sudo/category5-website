// The sign-in e-mail, shared by registration and by the e-mail-only sign-in.
import { mailer } from '@/lib/mail'
import { env } from '@/admin/env'
import { linkToken, releaseLink } from './auth'
import type { Registration } from './fields'

const hits = new Map<string, number[]>()
/** More than 5 requests from one address in 10 minutes. */
export const limited = (ip: string) => {
  const now = Date.now()
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000)
  arr.push(now)
  hits.set(ip, arr)
  return arr.length > 5
}

export const portalMailer = () => mailer(env('PORTAL_FROM') || env('CONTACT_FROM') || '"Category 5" <info@ethical-supplements.com>')

export async function sendLink(transport: NonNullable<ReturnType<typeof portalMailer>>, origin: string, r: Registration) {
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
}
