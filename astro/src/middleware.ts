// Guards the admin module. Public pages are prerendered and never reach this; only /admin/* and
// /api/admin/* (on-demand routes) do. Everything except the sign-in routes needs a session whose
// e-mail is still on the allowlist; state-changing requests must be same-origin (CSRF).
import { defineMiddleware } from 'astro:middleware'
import { currentUser } from '@/admin/auth'

/** The path as the router will finally see it: percent-decoded until stable (so /api/%61dmin and
 *  /api/%2561dmin are /api/admin), backslashes and repeated slashes folded, dot-segments resolved,
 *  lower-cased. Astro 4 matches routes on the decoded path but ctx.url.pathname stays encoded, so
 *  checking the raw pathname let /api/%61dmin/live skip this guard (found in the security review,
 *  30.11.2026). null = not decodable: such a request is refused. */
export function canonicalPath(raw: string): string | null {
  let s = raw
  for (let i = 0; i < 5; i++) {
    let d: string
    try { d = decodeURIComponent(s) } catch { return null }
    if (d === s) break
    s = d
    if (i === 4) return null // still changing after five rounds: not a real path
  }
  if (/[\u0000-\u001f]/.test(s)) return null
  const out: string[] = []
  for (const seg of s.replace(/\\/g, '/').split('/')) {
    if (seg === '' || seg === '.') continue
    if (seg === '..') { out.pop(); continue }
    out.push(seg.toLowerCase())
  }
  return '/' + out.join('/')
}

export const onRequest = defineMiddleware(async (ctx, next) => {
  const p = canonicalPath(ctx.url.pathname)
  if (p === null) return new Response('Bad request', { status: 400, headers: { 'Cache-Control': 'no-store' } })
  const page = p === '/admin' || p.startsWith('/admin/')
  const api = p === '/api/admin' || p.startsWith('/api/admin/')
  if (!page && !api) return next()

  const open = p === '/admin/login' || p === '/api/admin/auth/google' || p === '/api/admin/auth/callback'
  if (!open) {
    let user = null
    try { user = await currentUser(ctx.cookies) } catch (e) { console.error('[admin] auth check failed', e) }
    if (!user) {
      if (api) return Response.json({ error: 'unauthorized' }, { status: 401, headers: { 'Cache-Control': 'no-store' } })
      return ctx.redirect(`/admin/login?next=${encodeURIComponent(p)}`)
    }
    ctx.locals.admin = user
    if (ctx.request.method !== 'GET' && ctx.request.method !== 'HEAD') {
      const origin = ctx.request.headers.get('origin')
      if (!origin || new URL(origin).host !== ctx.url.host) return Response.json({ error: 'bad-origin' }, { status: 403 })
    }
  }
  const res = await next()
  res.headers.set('Cache-Control', 'no-store')
  res.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return res
})
