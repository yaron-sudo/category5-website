// Portal access. A visitor registers, receives a signed link by e-mail (proof that the address is
// theirs) and exchanges it for a session cookie. Every request re-reads portal_users, so blocking a
// user in /admin/portal takes effect at once. The signing key is derived separately from the admin
// one: a portal token can never pass as an admin session.
import { createHash } from 'node:crypto'
import { SignJWT, jwtVerify } from 'jose'
import type { AstroCookies } from 'astro'
import { env, PROD } from '@/admin/env'
import { q } from '@/admin/db'
import { parseRegistration, type Registration } from './fields'

const LINK_HOURS = 72
const SESSION_SECONDS = 30 * 24 * 3600
export const PORTAL_COOKIE = PROD ? '__Host-c5portal' : 'c5portal'

const key = () => {
  const s = env('PORTAL_SESSION_SECRET') || env('ADMIN_SESSION_SECRET')
  if (s.length < 32) throw new Error('PORTAL_SESSION_SECRET or ADMIN_SESSION_SECRET must be set (at least 32 characters)')
  return createHash('sha256').update(`c5-portal:${s}`).digest()
}

const sign = (claims: Record<string, unknown>, audience: string, expires: string) =>
  new SignJWT(claims).setProtectedHeader({ alg: 'HS256' }).setAudience(audience).setIssuedAt().setExpirationTime(expires).sign(key())

/** The details travel inside the link, so they are saved only after the address owner clicks it. */
export const linkToken = (r: Registration) => sign({ r }, 'portal-link', `${LINK_HOURS}h`)

/**
 * Records a registration request. Returns false when no e-mail should be sent: the address is
 * blocked, or a link already went out in the last two minutes (mail-bombing guard).
 */
export async function requestAccess(r: Registration): Promise<boolean> {
  // A verified user's details change only through the link (above), never by whoever types their address.
  await q(`INSERT INTO portal_users (email, name, phone, business_type, business_name, city)
           VALUES ($1,$2,$3,$4,$5,$6)
           ON CONFLICT (email) DO UPDATE SET name=$2, phone=$3, business_type=$4, business_name=$5, city=$6, consent_at=now()
           WHERE portal_users.verified_at IS NULL`,
    [r.email, r.name, r.phone, r.business_type, r.business_name, r.city || null])
  const due = await q(`UPDATE portal_users SET link_sent_at = now()
                       WHERE email = $1 AND NOT blocked AND (link_sent_at IS NULL OR link_sent_at < now() - interval '2 minutes')
                       RETURNING email`, [r.email])
  return due.length > 0
}

/**
 * E-mail-only sign-in: the stored details of a registered, unblocked address, or null when there is
 * nothing to send (unknown, blocked, or a link went out in the last two minutes).
 */
export async function requestLogin(email: string): Promise<Registration | null> {
  const rows = await q<Registration>(`UPDATE portal_users SET link_sent_at = now()
                       WHERE email = $1 AND NOT blocked AND (link_sent_at IS NULL OR link_sent_at < now() - interval '2 minutes')
                       RETURNING email, name, phone, business_type, business_name, COALESCE(city, '') AS city`, [email])
  return rows[0] ?? null
}

/** Lets the visitor ask again straight away when the e-mail could not be sent. */
export const releaseLink = (email: string) => q('UPDATE portal_users SET link_sent_at = NULL WHERE email = $1', [email])

/** Exchanges the e-mailed token for a session cookie. */
export async function enter(token: string, cookies: AstroCookies): Promise<boolean> {
  let r: Registration | null = null
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ['HS256'], audience: 'portal-link' })
    r = parseRegistration((payload as { r?: Record<string, unknown> }).r ?? {})
  } catch { return false }
  if (!r) return false
  const rows = await q(`UPDATE portal_users SET name=$2, phone=$3, business_type=$4, business_name=$5, city=$6,
                          verified_at = COALESCE(verified_at, now()), last_login = now()
                        WHERE email = $1 AND NOT blocked RETURNING email`,
    [r.email, r.name, r.phone, r.business_type, r.business_name, r.city || null])
  if (!rows.length) return false
  const session = await sign({ sub: r.email }, 'portal', `${SESSION_SECONDS}s`)
  cookies.set(PORTAL_COOKIE, session, { httpOnly: true, secure: PROD, sameSite: 'lax', path: '/', maxAge: SESSION_SECONDS })
  return true
}

/** The signed-in portal user's e-mail, or null. */
export async function portalUser(cookies: AstroCookies): Promise<string | null> {
  const raw = cookies.get(PORTAL_COOKIE)?.value
  if (!raw) return null
  let email: string
  try {
    const { payload } = await jwtVerify(raw, key(), { algorithms: ['HS256'], audience: 'portal' })
    if (!payload.sub) return null
    email = payload.sub
  } catch { return null }
  const rows = await q('SELECT 1 FROM portal_users WHERE email = $1 AND NOT blocked AND verified_at IS NOT NULL', [email])
  return rows.length ? email : null
}

// The live cookie's __Host- name makes the browser ignore any Set-Cookie without "Secure", a deletion
// included, so it is deleted with the same attributes it was set with.
export const leave = (cookies: AstroCookies) => cookies.delete(PORTAL_COOKIE, { httpOnly: true, secure: PROD, sameSite: 'lax', path: '/' })
