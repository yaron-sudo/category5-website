// The sign-in e-mail, shared by registration and by the e-mail-only sign-in.
import { mailer } from '@/lib/mail'
import { env } from '@/admin/env'
import { linkToken, releaseLink } from './auth'
import type { Registration } from './fields'

// The client's text (27.12.2026). Change the wording only on their request.
const MAIL = {
  subject: 'קישור הכניסה שלכם לפורטל השותפים של קטגוריה 5',
  opening: ['שלום רב,', 'קטגוריה 5 התחדשה במיתוג חדש, וחשוב לנו שהשותפים שלנו יכירו אותו מקרוב. לשם כך הקמנו את פורטל השותפים, והוא נועד לשתי מטרות:'],
  sections: [
    ['להכיר את המיתוג החדש', 'בפורטל מוסבר הרציונל שמאחורי המיתוג: מה השתנה ומדוע. כך אפשר להתחבר למותג ולהציג אותו ללקוחות מתוך היכרות.'],
    ['לעדכן את הפלטפורמות שלכם', 'כל החומרים מרוכזים במקום אחד וזמינים להורדה: הלוגו החדש, אייקוני הסדרות ותמונות המוצרים. נודה לכם על החלפת החומרים הקודמים בחדשים באתר, ברשתות החברתיות ובכל מקום שבו המותג מופיע אצלכם.'],
    ['חשוב לדעת: המעבר למיתוג החדש הוא הדרגתי', 'החלפת המוצרים תיעשה בהדרגה, ולכן ייתכן שבתקופה הקרובה יימצאו על המדף מוצרים במיתוג הקודם לצד מוצרים בנראות החדשה. חשוב לנו שתכירו את התהליך ותוכלו להסביר אותו גם ללקוחות.'],
  ],
  button: 'כניסה לפורטל',
  closing: ['הקישור תקף ל-72 שעות. אם פג תוקפו, אפשר לבקש קישור חדש בעמוד הפורטל באתר.', 'אם לא ביקשתם להיכנס לפורטל, אפשר להתעלם מהודעה זו.'],
  signature: ['תודה על השותפות,', 'צוות קטגוריה 5'],
}

const mailText = (link: string) => [...MAIL.opening, ...MAIL.sections.map(([h, t]) => `${h}\n${t}`), `${MAIL.button}:\n${link}`, ...MAIL.closing, MAIL.signature.join('\n')].join('\n\n')

const p = (t: string) => `<p style="margin:0 0 16px">${t}</p>`
const mailHtml = (link: string) => `<div dir="rtl" style="font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:1.6;color:#141414;text-align:right">${[
  ...MAIL.opening.map(p),
  ...MAIL.sections.map(([h, t]) => p(`<strong>${h}</strong><br>${t}`)),
  p(`<a href="${link}" style="display:inline-block;padding:11px 22px;border:1px solid #141414;border-radius:4px;color:#141414;text-decoration:none">${MAIL.button}</a>`),
  ...MAIL.closing.map(p),
  p(MAIL.signature.join('<br>')),
].join('')}</div>`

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
      subject: MAIL.subject,
      text: mailText(link),
      html: mailHtml(link),
    })
  } catch (e) {
    await releaseLink(r.email)
    throw e
  }
}
