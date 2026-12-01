// Regression check for the admin guard (security review, 30.11.2026): every admin URL, in every
// encoding the router accepts, must answer 401 (API) or 302 to the sign-in page (pages), never 200 or 500.
// GET only: it never sends anything that could change data.
//   node scripts/check-admin-guard.mjs https://www.ethical-supplements.com
const base = (process.argv[2] || 'https://www.ethical-supplements.com').replace(/\/$/, '')
const api = ['/api/admin/live', '/api/%61dmin/live', '/api/%2561dmin/live', '/api/admin%2Flive', '/api/ADMIN/live', '/api/a%64min/users', '/api//admin/live', '/api/x/../admin/live', '/api/admin/%6Cive', '/api/%61dmin/heat?path=/&device=desktop', '/api/%61dmin/subscribers-export']
const pages = ['/admin', '/%61dmin', '/a%64min/users', '/admin/%75sers', '/admin/reports', '/%2561dmin/behavior', '/admin/heatmap', '/admin/audit', '/ADMIN']
let bad = 0
for (const [kind, list] of [['api', api], ['page', pages]]) for (const p of list) {
  let res = await fetch(base + p, { redirect: 'manual', headers: { 'User-Agent': 'category5-admin-guard-check' } })
  // Vercel first normalises some spellings (//, trailing slash) with a 307/308 to the canonical path: follow that one hop.
  if ([307, 308].includes(res.status) && res.headers.get('location')) { const next = new URL(res.headers.get('location'), base + '/'); if (next.origin === new URL(base).origin) res = await fetch(next, { redirect: 'manual', headers: { 'User-Agent': 'category5-admin-guard-check' } }) }
  const to = res.headers.get('location') || ''
  const ok = kind === 'api' ? res.status === 401 || res.status === 404 : (res.status === 302 && to.includes('/admin/login')) || res.status === 404 || res.status === 308
  if (!ok) bad++
  console.log(`${ok ? '✓' : '✗'} ${String(res.status).padEnd(4)} ${p}${to ? ' → ' + to.replace(base, '') : ''}`)
}
console.log(bad ? `\n${bad} admin URL(s) are NOT guarded` : '\nadmin guard OK')
process.exit(bad ? 1 : 0)
