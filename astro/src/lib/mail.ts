// Outgoing mail, shared by the contact form (api/contact.ts) and the portal's sign-in link
// (api/portal/register.ts). Which transport is used depends on the variables set (astro/.env.example).
import nodemailer from 'nodemailer'

const env = (k: string) => (import.meta.env[k] as string | undefined) || process.env[k] || ''

export type Mail = { to: string; from: string; replyTo: string; subject: string; text: string; html: string }

async function sendSmtp(m: Mail) {
  const port = Number(env('SMTP_PORT') || 587)
  const transport = nodemailer.createTransport({
    host: env('SMTP_HOST'),
    port,
    secure: port === 465,
    auth: { user: env('SMTP_USER'), pass: env('SMTP_PASS') },
  })
  await transport.sendMail(m)
}

// Microsoft Graph, client-credentials flow: token from Entra, then
// /users/{sender}/sendMail as the mailbox. Reply-To carries the visitor.
async function sendGraph(m: Mail) {
  const login = env('MS_LOGIN_BASE') || 'https://login.microsoftonline.com'
  const graph = env('MS_GRAPH_BASE') || 'https://graph.microsoft.com'
  const tok = await fetch(`${login}/${env('MS_TENANT_ID')}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: env('MS_CLIENT_ID'), client_secret: env('MS_CLIENT_SECRET'), scope: `${graph}/.default`, grant_type: 'client_credentials' }),
  })
  if (!tok.ok) throw new Error(`graph token ${tok.status}: ${(await tok.text()).slice(0, 200)}`)
  const { access_token } = (await tok.json()) as { access_token: string }
  const [, replyName = '', replyAddr = m.replyTo] = m.replyTo.match(/^"?([^"<]*)"?\s*<([^>]+)>$/) ?? []
  const res = await fetch(`${graph}/v1.0/users/${encodeURIComponent(env('MS_SENDER'))}/sendMail`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${access_token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: {
        subject: m.subject,
        body: { contentType: 'HTML', content: m.html },
        toRecipients: [{ emailAddress: { address: m.to } }],
        replyTo: [{ emailAddress: { address: replyAddr.trim(), name: replyName.trim() } }],
      },
      saveToSentItems: false,
    }),
  })
  if (!res.ok) throw new Error(`graph send ${res.status}: ${(await res.text()).slice(0, 200)}`)
}

async function sendResend(m: Mail) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env('RESEND_API_KEY')}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: m.from, to: [m.to], reply_to: m.replyTo, subject: m.subject, text: m.text, html: m.html }),
  })
  if (!res.ok) throw new Error(`resend ${res.status}: ${(await res.text()).slice(0, 200)}`)
}

export const BREVO = () => env('BREVO_API_BASE') || 'https://api.brevo.com/v3'
export const brevoHeaders = () => ({ 'api-key': env('BREVO_API_KEY'), 'Content-Type': 'application/json', Accept: 'application/json' })

async function sendBrevo(m: Mail) {
  const [, fromName = '', fromAddr = m.from] = m.from.match(/^"?([^"<]*)"?\s*<([^>]+)>$/) ?? []
  const [, replyName = '', replyAddr = m.replyTo] = m.replyTo.match(/^"?([^"<]*)"?\s*<([^>]+)>$/) ?? []
  const res = await fetch(`${BREVO()}/smtp/email`, {
    method: 'POST',
    headers: brevoHeaders(),
    body: JSON.stringify({
      sender: { email: fromAddr.trim(), ...(fromName.trim() ? { name: fromName.trim() } : {}) },
      to: [{ email: m.to }],
      replyTo: { email: replyAddr.trim(), ...(replyName.trim() ? { name: replyName.trim() } : {}) },
      subject: m.subject, htmlContent: m.html, textContent: m.text,
    }),
  })
  if (!res.ok) throw new Error(`brevo send ${res.status}: ${(await res.text()).slice(0, 200)}`)
}

/** The configured transport and its sender address, or null when no mail service is set up.
 *  `from` overrides the sender of the HTTP transports (Resend / Brevo). */
export function mailer(from?: string) {
  const graph = env('MS_TENANT_ID') && env('MS_CLIENT_ID') && env('MS_CLIENT_SECRET') && env('MS_SENDER')
  if (graph) return { name: 'graph', from: env('MS_SENDER'), send: sendGraph }
  if (env('SMTP_HOST') && env('SMTP_USER') && env('SMTP_PASS')) return { name: 'smtp', from: env('SMTP_FROM') || `"אתר קטגוריה 5" <${env('SMTP_USER')}>`, send: sendSmtp }
  if (env('RESEND_API_KEY')) return { name: 'resend', from: from || env('CONTACT_FROM') || 'Category 5 <onboarding@resend.dev>', send: sendResend }
  if (env('BREVO_API_KEY') && (from || env('CONTACT_FROM'))) return { name: 'brevo', from: from || env('CONTACT_FROM'), send: sendBrevo }
  return null
}
