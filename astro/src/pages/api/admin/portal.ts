// The portal's registrations (owners and admins): GET = Excel file, POST = block / unblock.
import type { APIRoute } from 'astro'
import { audit, can, normEmail } from '@/admin/auth'
import { q } from '@/admin/db'
import { buildXlsx } from '@/admin/xlsx'

export const prerender = false
const fmt = (d: string | null) => (d ? new Date(d).toLocaleString('he-IL', { timeZone: 'Asia/Jerusalem', dateStyle: 'short', timeStyle: 'short' }) : '')
const no = (error: string, status: number) => Response.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } })

export const GET: APIRoute = async ({ locals }) => {
  const me = locals.admin
  if (!me) return no('unauthorized', 401)
  if (!can(me.role, 'subscribers.read')) return no('forbidden', 403)
  const rows = await q('SELECT * FROM portal_users ORDER BY created_at DESC')
  const xlsx = buildXlsx('נרשמי הפורטל', ['שם', 'אימייל', 'טלפון', 'סוג העסק', 'שם העסק', 'עיר', 'נרשם', 'אומת', 'כניסה אחרונה', 'חסום'],
    rows.map((r) => [r.name, r.email, r.phone, r.business_type, r.business_name, r.city ?? '', fmt(r.created_at), fmt(r.verified_at), fmt(r.last_login), r.blocked ? 'כן' : '']), [20, 30, 16, 14, 24, 14, 18, 18, 18, 8])
  await audit(me.email, 'portal.export', null, { rows: rows.length })
  return new Response(xlsx, { headers: {
    'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'Content-Disposition': `attachment; filename="category5-portal-users-${new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Jerusalem' })}.xlsx"`,
    'Cache-Control': 'no-store',
  } })
}

export const POST: APIRoute = async ({ locals, request, redirect }) => {
  const me = locals.admin
  if (!me) return no('unauthorized', 401)
  if (!can(me.role, 'subscribers.read')) return no('forbidden', 403)
  const form = await request.formData()
  const email = normEmail(String(form.get('email') ?? '')), blocked = form.get('blocked') === '1'
  const done = await q('UPDATE portal_users SET blocked = $2 WHERE email = $1 RETURNING email', [email, blocked])
  if (done.length) await audit(me.email, blocked ? 'portal.block' : 'portal.unblock', email)
  return redirect('/admin/portal', 303)
}
