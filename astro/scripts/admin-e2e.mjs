// End-to-end check of the admin sign-in + allowlist, against a mock Google (OIDC) server and an
// embedded Postgres. Run: node scripts/admin-e2e.mjs   (starts `astro dev` itself)
import http from 'node:http'
import { spawn } from 'node:child_process'
import { generateKeyPair, exportJWK, SignJWT } from 'jose'
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright')

const MOCK = 4599, SITE = 4388, BASE = `http://localhost:${SITE}`
const { publicKey, privateKey } = await generateKeyPair('RS256')
const jwk = { ...(await exportJWK(publicKey)), kid: 'k1', alg: 'RS256', use: 'sig' }
let who = { email: 'owner@example.test', verified: true }
const codes = new Map()
let anthropicCalls = 0
const mock = http.createServer(async (req, res) => {
  const u = new URL(req.url, `http://localhost:${MOCK}`)
  if (u.pathname === '/set') { who = { email: u.searchParams.get('email'), verified: u.searchParams.get('verified') !== 'false' }; return res.end('ok') }
  if (u.pathname === '/auth') {
    const code = Math.random().toString(36).slice(2); codes.set(code, { nonce: u.searchParams.get('nonce'), ...who })
    res.writeHead(302, { Location: `${u.searchParams.get('redirect_uri')}?code=${code}&state=${u.searchParams.get('state')}` }); return res.end()
  }
  if (u.pathname === '/anthropic/v1/messages') {
    let body = ''; for await (const c of req) body += c
    anthropicCalls++
    res.setHeader('content-type', 'application/json')
    return res.end(JSON.stringify({ id: 'msg_test', type: 'message', role: 'assistant', model: 'claude-haiku-5-5', stop_reason: 'end_turn', usage: { input_tokens: 1, output_tokens: 1 }, content: [{ type: 'text', text: '{"Springfield": "ספרינגפילד"}' }] }))
  }
  if (u.pathname.startsWith('/brevo/')) {
    const people = [
      ['a-very-long-address-' + 'x'.repeat(48) + '@subdomain-' + 'y'.repeat(30) + '.example.test', 'שם-ארוך-מאוד-' + 'ש'.repeat(40), '', 'footer-' + 'z'.repeat(60), new Date(Date.now() - 5 * 60e3).toISOString(), false],
      ['a@example.test', 'דנה', 'כהן', 'footer', new Date(Date.now() - 10 * 60e3).toISOString(), false],
      ['y@example.test', 'אתמול', '', 'contact', new Date(Date.now() - 24 * 3600e3).toISOString(), false],
      ['b@example.test', '=HYPERLINK("http://x")', '', 'contact', new Date(Date.now() - 20 * 864e5).toISOString(), false],
      ['c@example.test', '', '', '', new Date(Date.now() - 300 * 864e5).toISOString(), true]]
      .map(([email, f, l, s, at, bl]) => ({ email, emailBlacklisted: bl, createdAt: at, modifiedAt: at, listIds: [7], attributes: { FIRSTNAME: f, LASTNAME: l, SOURCE: s } }))
    res.setHeader('content-type', 'application/json')
    if (req.headers['api-key'] !== 'brevo-test') { res.statusCode = 401; return res.end('{}') }
    if (u.pathname === '/brevo/contacts/lists/7') return res.end(JSON.stringify({ name: 'Newsletter', uniqueSubscribers: 5, totalBlacklisted: 1 }))
    if (u.pathname === '/brevo/contacts/lists/7/contacts') { const o = +u.searchParams.get('offset') || 0, l = +u.searchParams.get('limit') || 50; return res.end(JSON.stringify({ contacts: people.slice(o, o + l), count: 3 })) }
    const hit = people.find((x) => '/brevo/contacts/' + encodeURIComponent(x.email) === u.pathname)
    if (hit) return res.end(JSON.stringify(hit))
    res.statusCode = 404; return res.end('{}')
  }
  if (u.pathname === '/jwks') { res.setHeader('content-type', 'application/json'); return res.end(JSON.stringify({ keys: [jwk] })) }
  if (u.pathname === '/token') {
    let body = ''; for await (const c of req) body += c
    const p = new URLSearchParams(body), c = codes.get(p.get('code'))
    if (!c || !p.get('code_verifier')) { res.statusCode = 400; return res.end('{}') }
    const id = await new SignJWT({ email: c.email, email_verified: c.verified, name: 'Test ' + c.email.split('@')[0], nonce: c.nonce })
      .setProtectedHeader({ alg: 'RS256', kid: 'k1' }).setIssuer(`http://localhost:${MOCK}`).setAudience('test-client').setIssuedAt().setExpirationTime('5m').sign(privateKey)
    res.setHeader('content-type', 'application/json'); return res.end(JSON.stringify({ id_token: id }))
  }
  res.statusCode = 404; res.end()
}).listen(MOCK)

const dev = spawn('npx', ['astro', 'dev', '--port', String(SITE)], { cwd: new URL('..', import.meta.url).pathname, env: { ...process.env,
  ADMIN_DB: 'pglite', BREVO_API_KEY: 'brevo-test', BREVO_LIST_ID: '7', BREVO_API_BASE: `http://localhost:${MOCK}/brevo`, CRON_SECRET: 'cron-test-secret', ANTHROPIC_API_KEY: 'test-key', ANTHROPIC_BASE_URL: `http://localhost:${MOCK}/anthropic`, ANALYTICS_ALLOW_HEADLESS: '1', ANALYTICS_ALLOW_BACKDATE: '1', GOOGLE_CLIENT_ID: 'test-client', GOOGLE_CLIENT_SECRET: 'x', ADMIN_SESSION_SECRET: 'unit-test-secret-unit-test-secret-1234',
  ADMIN_BOOTSTRAP_EMAILS: 'owner@example.test', ADMIN_OIDC_AUTH_URL: `http://localhost:${MOCK}/auth`, ADMIN_OIDC_TOKEN_URL: `http://localhost:${MOCK}/token`,
  ADMIN_OIDC_JWKS_URL: `http://localhost:${MOCK}/jwks`, ADMIN_OIDC_ISSUER: `http://localhost:${MOCK}` }, stdio: 'pipe' })
let log = ''; dev.stdout.on('data', (d) => (log += d)); dev.stderr.on('data', (d) => (log += d))
for (let i = 0; i < 90 && !/localhost:\d+/.test(log); i++) await new Promise((r) => setTimeout(r, 500))

let failed = 0
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) failed++ }
const setWho = (email, verified = true) => fetch(`http://localhost:${MOCK}/set?email=${email}&verified=${verified}`)
const browser = await chromium.launch()
async function login(ctx, email, verified = true) {
  await setWho(email, verified)
  const page = await ctx.newPage()
  await page.goto(`${BASE}/admin/login`)
  await page.click('text=התחברות עם Google')
  await page.waitForLoadState('networkidle')
  return page
}
try {
  const a = await browser.newContext()
  let p = await a.newPage()
  await p.goto(`${BASE}/admin/users`); ok(p.url().includes('/admin/login'), 'anonymous → redirected to login')
  const api = await a.request.get(`${BASE}/api/admin/users`); ok(api.status() === 401 || api.status() === 404 || api.status() === 405, `anonymous API → ${api.status()}`)
  p = await login(a, 'stranger@example.test'); ok(p.url().includes('e=denied'), 'unlisted Google account is denied')
  p = await login(a, 'owner@example.test', false); ok(p.url().includes('e=unverified'), 'unverified e-mail is denied')
  p = await login(a, 'owner@example.test'); ok(p.url().endsWith('/admin'), 'bootstrap owner signs in')
  await p.goto(`${BASE}/admin/users`); ok(await p.locator('text=owner@example.test').count() > 0, 'owner listed on users page')
  await p.fill('form.ad-row input[name=email]', 'Viewer@Example.test'); await p.selectOption('form.ad-row select[name=role]', 'viewer'); await p.click('form.ad-row button')
  await p.waitForLoadState('networkidle'); ok(await p.locator('text=viewer@example.test').count() > 0, 'owner adds viewer (e-mail normalised)')
  await p.fill('form.ad-row input[name=email]', 'viewer@example.test'); await p.click('form.ad-row button')
  ok(p.url().includes('e=exists'), 'duplicate rejected')
  // last owner protection
  const r1 = await a.request.post(`${BASE}/api/admin/users`, { form: { action: 'remove', email: 'owner@example.test' }, headers: { origin: BASE }, maxRedirects: 0 })
  ok((r1.headers().location ?? '').includes('e=lastowner'), 'last owner cannot be removed')
  // CSRF: foreign origin
  const r2 = await a.request.post(`${BASE}/api/admin/users`, { form: { action: 'add', email: 'x@example.test', role: 'owner' }, headers: { origin: 'https://evil.example' }, maxRedirects: 0 })
  ok(r2.status() === 403, 'cross-origin POST blocked')

  const b = await browser.newContext()
  const vp = await login(b, 'viewer@example.test'); ok(vp.url().endsWith('/admin'), 'viewer signs in')
  await vp.goto(`${BASE}/admin/users`); ok(await vp.locator('form[action="/api/admin/users"]').count() === 0, 'viewer sees no management forms')
  const r3 = await b.request.post(`${BASE}/api/admin/users`, { form: { action: 'add', email: 'y@example.test', role: 'owner' }, headers: { origin: BASE }, maxRedirects: 0 })
  ok((r3.headers().location ?? '').includes('e=forbidden'), 'viewer cannot add users')
  // owner removes viewer → viewer's existing session stops working at once
  await p.goto(`${BASE}/admin/users`)
  await p.locator('tr', { hasText: 'viewer@example.test' }).locator('button:has-text("הסרה")').click(); await p.waitForLoadState('networkidle')
  await vp.goto(`${BASE}/admin`); ok(vp.url().includes('/admin/login'), 'removed user is locked out immediately')
  await p.goto(`${BASE}/admin/audit`); const t = await p.locator('table').innerText()
  ok(/ניסיון כניסה נדחה/.test(t) && /הוספת משתמש/.test(t) && /הסרת משתמש/.test(t), 'audit log records denial, add and remove')
  const hdr = (await a.request.get(`${BASE}/admin`)).headers(); ok(/noindex/.test(hdr['x-robots-tag'] ?? '') && /no-store/.test(hdr['cache-control'] ?? ''), 'admin pages: noindex + no-store')
  // ---- analytics: tracker → ingest → dashboards ------------------------------------------------
  const pub = await browser.newContext({ extraHTTPHeaders: { 'x-vercel-ip-city': 'Tel%20Aviv', 'x-vercel-ip-country': 'IL', 'x-vercel-ip-latitude': '32.0853', 'x-vercel-ip-longitude': '34.7818', 'accept-language': 'he-IL,he;q=0.9' }, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36', viewport: { width: 1280, height: 800 } })
  const pg = await pub.newPage()
  await pg.route('**/*googletagmanager*', (r) => r.abort())
  await pg.goto(`${BASE}/?utm_source=newsletter&utm_medium=email&utm_campaign=winter`, { waitUntil: 'load' })
  await pg.waitForTimeout(2500); await pg.mouse.move(100, 100); await pg.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await pg.waitForTimeout(2200)
  await pg.evaluate(() => { const a = document.createElement('a'); a.href = 'https://www.super-pharm.co.il/x?y=1'; a.textContent = 'x'; a.addEventListener('click', (e) => e.preventDefault()); document.body.appendChild(a); a.click() })
  await pg.goto(`${BASE}/search?q=magnesium`, { waitUntil: 'load' })
  await pg.fill('#q', 'zzzxqv'); await pg.waitForTimeout(3300)
  await pg.goto(`${BASE}/old-wp-page-xyz`, { waitUntil: 'load' }); await pg.waitForTimeout(1500)
  await pg.goto(`${BASE}/glossary`, { waitUntil: 'load' }); await pg.waitForTimeout(1200)
  const dnt = await browser.newContext({ extraHTTPHeaders: {}, userAgent: 'Mozilla/5.0 Chrome/124 Safari/537.36' }); const dp = await dnt.newPage()
  await dp.addInitScript(() => { Object.defineProperty(navigator, 'globalPrivacyControl', { value: true }) })
  await dp.goto(`${BASE}/legal/privacy`, { waitUntil: 'load' }); await dp.waitForTimeout(1500)
  { const lc = await browser.newContext({ extraHTTPHeaders: { 'x-vercel-ip-city': 'Springfield', 'x-vercel-ip-country': 'US', 'x-vercel-ip-latitude': '39.1', 'x-vercel-ip-longitude': '-77.5' }, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124 Safari/537.36', viewport: { width: 1280, height: 800 } }); const lp = await lc.newPage(); await lp.goto(`${BASE}/stores`, { waitUntil: 'load' }); await lp.waitForTimeout(1500) }
  { const xc = await browser.newContext({ extraHTTPHeaders: { 'x-vercel-ip-city': 'Leesburg', 'x-vercel-ip-country': 'US', 'x-vercel-ip-latitude': '39.1', 'x-vercel-ip-longitude': '-77.5' }, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124 Safari/537.36', viewport: { width: 1280, height: 800 } }); const xp = await xc.newPage(); await xp.goto(`${BASE}/contact`, { waitUntil: 'load' }); await xp.waitForTimeout(1200) }
  const bot = await a.request.post(`${BASE}/api/c5/e`, { data: JSON.stringify({ t: 'pv', p: 'botbotbot1', u: '/bot-page' }), headers: { 'user-agent': 'Googlebot/2.1', 'content-type': 'text/plain' } })
  ok(bot.status() === 204, 'ingest answers 204 to bots')
  await pg.goto(`${BASE}/`, { waitUntil: 'load' }); await pg.waitForTimeout(500)
  await pg.goto('about:blank'); await pg.waitForTimeout(800)
  p = await login(await browser.newContext(), 'owner@example.test')
  await p.goto(`${BASE}/admin?d=7`); const home = await p.locator('main').innerText()
  ok(/צפיות בעמודים/.test(home) && !/אין עדיין נתונים/.test(home), 'overview shows data')
  ok(/גולשים באתר עכשיו/.test(home) && +(await p.locator('[data-live-n]').innerText()).replace(/,/g, '') >= 1, 'dashboard shows visitors online now')
  ok(await p.locator('.pcard').count() === 4 && /היום/.test(home) && /אתמול/.test(home) && /7 ימים אחרונים/.test(home) && /30 ימים אחרונים/.test(home), 'dashboard has today / yesterday / week / month cards with comparison')
  ok(/תל אביב-יפו/.test(home) && !/Tel Aviv/.test(home) && /ישראל/.test(home) && !/>IL</.test(home), 'cities and countries are shown in Hebrew')
  ok(/ספרינגפילד/.test(home) && /ארצות הברית/.test(home) && !/Springfield/.test(home), 'a city missing from the dictionary is translated by the model; the country is Hebrew')
  ok(anthropicCalls === 1, `the translation is requested once and cached (${anthropicCalls} calls)`)
  ok(!/Leesburg|לסבורג|\/contact/.test(home) , 'traffic from the excluded place (Leesburg, US) is not counted')
  await p.goto(`${BASE}/admin/exclusions`); ok(/Leesburg/.test(await p.locator('main').innerText()), 'Leesburg is pre-excluded and listed on the exclusions page')
  await p.goto(`${BASE}/admin?d=7`)
  ok(/Chrome/.test(home) && /Windows/.test(home) && /עברית/.test(home), 'browser, OS and language are listed')
  await p.waitForSelector('.geo-map .leaflet-interactive', { timeout: 8000 }).catch(() => {})
  ok(await p.locator('.geo-map .leaflet-interactive').count() >= 1, 'visitors map shows a marker for the city')
  await p.locator('.geo-slot').screenshot({ path: '/tmp/claude-0/-home-user-category5-website/f29084dd-6583-5ae2-ae21-70c3bc202f8a/scratchpad/map.png' })
  ok(/מאיפה הם מגיעים/.test(home) && /קמפיינים/.test(await p.locator('[data-live-from]').textContent()) && /תל אביב-יפו/.test(await p.locator('[data-live-visitors]').textContent()), 'live visitors show how they arrived (source, Hebrew city)')
  await p.locator('.live').screenshot({ path: '/tmp/claude-0/-home-user-category5-website/f29084dd-6583-5ae2-ae21-70c3bc202f8a/scratchpad/live.png' })
  ok(/האירוע האחרון התקבל לפני/.test(await p.locator('[data-live-last]').innerText()), 'live card says when the last event arrived')
  const liveJson = await (await p.request.get(`${BASE}/api/admin/live`)).json(); ok(liveJson.now >= 1 && Array.isArray(liveJson.pages) && liveJson.visitors?.length >= 1 && liveJson.visitors[0].source && liveJson.sources?.length >= 1 && !('vid' in liveJson.visitors[0]), 'live API returns the online count with sources and no visitor ids')
  await p.goto(`${BASE}/admin?d=1`); const todayText = await p.locator('main').innerText()
  ok(await p.locator('.ad-range a[aria-current]').innerText() === 'היום' && /מגמה: היום מול אתמול/.test(todayText) && /כניסות לפי שעה/.test(todayText), 'range filter has "today" (hourly trend against yesterday)')
  await p.goto(`${BASE}/admin?d=7`)
  await p.locator('.live-acc summary').first().click(); ok(await p.locator('.live-acc').first().evaluate((e) => e.open), 'live card accordion opens')
  ok(await p.locator('nav[aria-label="טווח זמן"] a').count() === 5, 'range filter shows today / yesterday / 7 / 30 / 90')
  ok(await p.locator('.lc').count() === 2 && await p.locator('.lc-cur').count() === 2, 'trend charts rendered (current vs previous period)')
  await p.locator('.lc-plot').first().hover(); await p.waitForTimeout(250)
  ok(await p.locator('.lc-tip').first().isVisible() && /נוכחית/.test(await p.locator('.lc-tip').first().innerText()), 'chart hover shows the tooltip with both periods')
  await p.setViewportSize({ width: 1300, height: 1000 }); await p.goto(`${BASE}/admin?d=7`); await p.waitForTimeout(600); await p.screenshot({ path: '/tmp/claude-0/-home-user-category5-website/f29084dd-6583-5ae2-ae21-70c3bc202f8a/scratchpad/dash.png', fullPage: true })
  ok(/קמפיינים/.test(home) && /newsletter/.test(home), 'campaign (utm) attributed')
  ok(!/bot-page/.test(home), 'bot not counted')
  ok(!/legal\/privacy/.test(home), 'Global Privacy Control visitor not tracked')
  ok(/\/search/.test(home) && /\/glossary/.test(home), 'pages listed')
  ok(/[0-9]+\s*שנ׳|[0-9]:[0-9]{2}/.test(home), 'dwell time recorded')
  await p.goto(`${BASE}/admin/behavior?d=7`); const beh = await p.locator('main').innerText()
  ok(/super-pharm\.co\.il\/x/.test(beh) && !/y=1/.test(beh), 'outbound store click recorded without query string')
  ok(/zzzxqv/.test(beh), 'zero-result search recorded')
  ok(/old-wp-page-xyz/.test(beh), '404 recorded')
  // ---- chat management ---------------------------------------------------------------------------
  const ask = await a.request.post(`${BASE}/api/ask`, { data: { question: 'what helps diabetes? mail me at jane@example.com 0501234567', lang: 'en', sid: 'sid-test-1', history: [] }, headers: { origin: BASE, 'content-type': 'application/json', 'user-agent': 'Mozilla/5.0 Chrome/124 Safari/537.36' } })
  ok(ask.status() === 200, `/api/ask answers a blocked question (${ask.status()})`)
  await p.goto(`${BASE}/admin/chat?d=7&f=all`); const chat = await p.locator('main').innerText()
  ok(/נחסמה/.test(chat) && /what helps diabetes/.test(chat), 'chat question is logged')
  ok(!/jane@example\.com|0501234567/.test(chat), 'e-mail and phone are redacted in the log')
  await p.click('a:has-text("what helps diabetes")'); await p.waitForLoadState('networkidle')
  await p.click('button[value=bad]'); await p.waitForLoadState('networkidle')
  ok(await p.locator('text=סומנה כבעייתית').count() > 0, 'admin can review a turn')
  await p.fill('form[action="/api/admin/chat"] input[name=question]', 'האם המוצר טבעוני?'); await p.fill('textarea[name=answer]', 'כן, ראו את התווית.'); await p.check('input[name=approve]'); await p.click('form:has(textarea[name=answer]) button[type=submit]'); await p.waitForLoadState('networkidle')
  ok(/אושרה/.test(await p.locator('main').innerText()) && /האם המוצר טבעוני/.test(await p.locator('main').innerText()), 'owner approves an answer')
  const vp2 = await login(await browser.newContext(), 'owner@example.test')
  await vp2.goto(`${BASE}/admin/chat/answers`)
  await vp2.fill('input[name=question]', 'שאלת טיוטה'); await vp2.fill('textarea[name=answer]', 'טיוטה'); await vp2.click('form:has(textarea[name=answer]) button[type=submit]'); await vp2.waitForLoadState('networkidle')
  ok(await vp2.locator('tr:has-text("שאלת טיוטה") >> text=טיוטה').count() > 0, 'draft saved')
  await setWho('adm@example.test'); await p.goto(`${BASE}/admin/users`)
  await p.fill('form.ad-row input[name=email]', 'adm@example.test'); await p.selectOption('form.ad-row select[name=role]', 'admin'); await p.click('form.ad-row button'); await p.waitForLoadState('networkidle')
  await p.fill('form.ad-row input[name=email]', 'view2@example.test'); await p.selectOption('form.ad-row select[name=role]', 'viewer'); await p.click('form.ad-row button'); await p.waitForLoadState('networkidle')
  const ad = await login(await browser.newContext(), 'adm@example.test')
  await ad.goto(`${BASE}/admin/chat/answers`); ok(await ad.locator('button:has-text("אישור")').count() === 0, 'admin cannot approve answers')
  const r4 = await ad.request.post(`${BASE}/api/admin/chat`, { form: { action: 'answer.approve', id: '2' }, headers: { origin: BASE }, maxRedirects: 0 })
  ok((r4.headers().location ?? '').length > 0, 'admin approve request is refused (redirect)'); await vp2.goto(`${BASE}/admin/chat/answers`)
  ok(await vp2.locator('tr:has-text("שאלת טיוטה") >> text=טיוטה').count() > 0, 'draft is still a draft after the admin attempt')
  const vw = await login(await browser.newContext(), 'view2@example.test'); await vw.goto(`${BASE}/admin/chat`); ok(!vw.url().endsWith('/admin/chat'), 'viewer cannot open chat transcripts')
  // ---- heat map: clicks only after consent ---------------------------------------------------------
  const noc = await browser.newContext({ viewport: { width: 1280, height: 800 }, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36' }); const np = await noc.newPage()
  await np.goto(`${BASE}/glossary`, { waitUntil: 'load' }); await np.waitForTimeout(800)
  for (let i = 0; i < 3; i++) await np.mouse.click(400 + i * 10, 300)
  await np.goto('about:blank'); await np.waitForTimeout(800)
  const yes = await browser.newContext({ viewport: { width: 1280, height: 800 }, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36' }); const yp = await yes.newPage()
  await yp.goto(`${BASE}/glossary`, { waitUntil: 'load' }); await yp.waitForTimeout(800)
  await yp.click('[data-cc-accept]'); await yp.waitForTimeout(500)
  await yp.mouse.click(640, 400); await yp.mouse.click(642, 402)
  await yp.goto('about:blank'); await yp.waitForTimeout(1000)
  const heat = await (await p.request.get(`${BASE}/api/admin/heat?path=/glossary&device=desktop&d=7`)).json()
  ok(heat.total === 2, `heat map: only consented clicks are stored (${heat.total})`)
  ok(heat.views >= 1 && heat.scroll.length === 21, 'heat map: scroll distribution available')
  await p.goto(`${BASE}/admin/heatmap?d=7&path=/glossary&device=desktop`); await p.waitForTimeout(2500)
  ok(/2 לחיצות/.test(await p.locator('[data-stats]').innerText()), 'heat map page shows the click count')
  const painted = await p.evaluate(() => { const c = document.querySelector('.hm-canvas'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) return true; return false })
  ok(painted, 'heat map canvas is painted')
  const frameOk = await p.evaluate(() => { try { return !!document.querySelector('.hm-frame').contentDocument.querySelector('main') } catch { return false } })
  ok(frameOk, 'page preview (same-origin frame) loads')
  await p.setViewportSize({ width: 1300, height: 900 }); await p.screenshot({ path: '/tmp/claude-0/-home-user-category5-website/f29084dd-6583-5ae2-ae21-70c3bc202f8a/scratchpad/heat.png' }); await p.goto(`${BASE}/admin/chat?d=7&f=all`); await p.screenshot({ path: '/tmp/claude-0/-home-user-category5-website/f29084dd-6583-5ae2-ae21-70c3bc202f8a/scratchpad/chat.png' })
  // ---- reports: digest + alerts -------------------------------------------------------------------
  ok((await a.request.get(`${BASE}/api/cron/digest`)).status() === 401, 'cron digest refuses requests without the secret')
  ok((await a.request.get(`${BASE}/api/cron/digest`, { headers: { authorization: 'Bearer wrong' } })).status() === 401, 'cron digest refuses a wrong secret')
  const al = await (await a.request.get(`${BASE}/api/cron/alerts`, { headers: { authorization: 'Bearer cron-test-secret' } })).json(); ok(al.alerts === 0, 'alerts cron: nothing unusual')
  await p.goto(`${BASE}/admin/users`); await p.locator('tr', { hasText: 'owner@example.test' }).locator('button:has-text("הפעלה")').click(); await p.waitForLoadState('networkidle')
  ok(await p.locator('tr', { hasText: 'owner@example.test' }).locator('button:has-text("ביטול")').count() > 0, 'owner switches the weekly digest on')
  const dg = await (await a.request.get(`${BASE}/api/cron/digest`, { headers: { authorization: 'Bearer cron-test-secret' } })).json(); ok(dg.recipients === 1 && dg.sent === 0, `digest cron finds the recipient, mail unconfigured → nothing sent (${JSON.stringify(dg)})`)
  await p.goto(`${BASE}/admin/reports`); const rep = await p.locator('main').innerText(); ok(/דוח שבועי/.test(rep) && /מבקרים/.test(rep), 'reports page renders the digest preview')
  await p.click('button:has-text("שליחת הדוח אליי")'); await p.waitForLoadState('networkidle'); ok(/לא מוגדרת/.test(await p.locator('main').innerText()), 'send-to-me explains that mail is not configured')
  await p.goto(`${BASE}/admin?d=30`); { const sc = ((await p.locator('.subs-panel[aria-label="רשימת תפוצה"]').textContent()) ?? '').replace(/\s+/g, ' ')
    ok(/5\s*מצטרפים ברשימה/.test(sc) && /2\s*הצטרפו היום/.test(sc) && /1\s*הצטרפו אתמול/.test(sc) && /3\s*הצטרפו ב-7 הימים/.test(sc) && /4\s*הצטרפו ב-30 הימים/.test(sc) && /4\s*הצטרפו ב-90 הימים/.test(sc), `dashboard shows the list figures: total, today, 7, 30, 90 (${sc.slice(0, 160)})`)
    ok(await p.locator('.subs-kpi.sel').count() === 2 && /30 הימים/.test(await p.locator('.subs-kpi.sel').first().innerText()), 'the dashboard filter highlights its figure in both panels')
    ok(await p.locator('.subs-panel').count() === 2 && (await p.locator('.subs-panel').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)))).every((w, _, a) => w === a[0]), 'chat and distribution-list panels have the same width') }
  for (const path of ['/admin', '/admin/behavior', '/admin/heatmap', '/admin/chat']) { await p.goto(`${BASE}${path}`); ok((await p.locator('nav[aria-label="טווח זמן"] a[aria-current]').first().innerText()) === 'היום', `default filter is "today" on ${path}`) }
  await p.goto(`${BASE}/admin/subscribers`); ok(/היום/.test(await p.locator('.ad-range a[aria-current]').innerText()), 'default filter is "today" on /admin/subscribers')
  await p.goto(`${BASE}/admin`); ok(await p.locator('.subs-panel a.subs-link[href^="/admin/chat"]').count() === 1, 'overview has a direct link to chat management')
  await p.click('.subs-panel a.subs-link[href^="/admin/chat"]'); ok(/\/admin\/chat(\?|$)/.test(p.url()), 'the link opens chat management')
  const vw2 = await login(await browser.newContext(), 'view2@example.test'); await vw2.goto(`${BASE}/admin`); ok(await vw2.locator('.subs-panel').count() === 0, 'viewers do not get the chat shortcut')
  // The production CSP (vercel.json) must let the admin frame the site's own pages (heat-map preview).
  { const { readFileSync } = await import('node:fs'); const cfg = JSON.parse(readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8'))
    const csps = cfg.headers.flatMap((h) => h.headers).filter((x) => x.key === 'Content-Security-Policy').map((x) => x.value)
    ok(csps.length > 0 && csps.every((c) => /frame-src [^;]*'self'/.test(c) && /frame-ancestors 'self'/.test(c)), 'vercel.json CSP allows same-origin frames (heat-map preview)') }
  // ---- Brevo subscribers: list + Excel ----------------------------------------------------------------
  await p.goto(`${BASE}/admin/subscribers?d=all`); const subs = await p.locator('main').innerText()
  ok(/a@example\.test/.test(subs) && /דנה כהן/.test(subs) && /footer/.test(subs), 'subscribers page lists the Brevo contacts')
  ok(/מצטרפים ברשימה/.test(subs), 'subscribers page shows the total')
  await p.goto(`${BASE}/admin/subscribers?d=today`); const stoday = await p.locator('main').innerText(); ok(/הצטרפו היום/.test(stoday) && /\bdana\b|a@example\.test/.test(stoday) && !/b@example\.test/.test(stoday) && /היום/.test(await p.locator('.ad-kpi.sel').innerText()), 'range "today": figure highlighted and only today\'s joins listed')
  await p.goto(`${BASE}/admin/subscribers?d=30`); ok(/30 הימים/.test(await p.locator('.ad-kpi.sel').innerText()) && await p.locator('.ad-range a').count() === 6, 'subscribers page offers today / yesterday / 7 / 30 / 90 / all and highlights the figure of the filter')
  await p.goto(`${BASE}/admin/subscribers`)
  await p.fill('input[name=q]', 'b@example.test'); await p.click('form.ad-row button:has-text("חיפוש")'); await p.waitForLoadState('networkidle')
  ok(/b@example\.test/.test(await p.locator('main').innerText()) && !/a@example\.test/.test(await p.locator('main').innerText()), 'search by e-mail finds the contact')
  const xr = await p.request.get(`${BASE}/api/admin/subscribers-export`)
  ok(xr.status() === 200 && /spreadsheetml/.test(xr.headers()['content-type'] ?? '') && /attachment; filename="category5-distribution-list-\d{4}-\d{2}-\d{2}\.xlsx"/.test(xr.headers()['content-disposition'] ?? ''), 'Excel download is served as .xlsx')
  { const { writeFileSync } = await import('node:fs'); const { execFileSync } = await import('node:child_process'); writeFileSync('/tmp/c5-subs.xlsx', await xr.body())
    const j = JSON.parse(execFileSync('python3', ['-c', "import openpyxl,json;ws=openpyxl.load_workbook('/tmp/c5-subs.xlsx').active;rows=[[c.value for c in r] for r in ws.iter_rows()];print(json.dumps({'n':ws.max_row,'h':rows[0][0],'by':{r[0]:r for r in rows[1:]},'rtl':ws.sheet_view.rightToLeft},ensure_ascii=False))"]).toString())
    ok(j.n === 6 && j.h === 'אימייל' && j.by['a@example.test'][1] === 'דנה' && j.by['b@example.test'][1] === '=HYPERLINK("http://x")' && j.by['c@example.test'][6] === 'חסום / הוסר' && j.rtl === true, `Excel file opens (openpyxl): ${j.n} rows`) }
  const vs = await login(await browser.newContext(), 'view2@example.test'); await vs.goto(`${BASE}/admin/subscribers`); ok(!vs.url().endsWith('/admin/subscribers'), 'viewer cannot open the subscribers page')
  ok((await vs.request.get(`${BASE}/api/admin/subscribers-export`)).status() === 403, 'viewer cannot download the list')
  await p.goto(`${BASE}/admin/audit`); ok(/הורדת רשימת תפוצה/.test(await p.locator('table').innerText()), 'download is written to the audit log')
  // ---- long, realistic values (what real traffic looks like) -------------------------------------------------------------------------
  { const H = { origin: BASE, 'content-type': 'text/plain', 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36', 'x-vercel-ip-city': 'Kfar%20Yehoshua%20Long%20Name', 'x-vercel-ip-country': 'IL' }
    const send = (o) => a.request.post(`${BASE}/api/c5/e`, { data: JSON.stringify(o), headers: H })
    const long = '/products/' + 'liposomal-magnesium-bisglycinate-'.repeat(5)
    await send({ t: 'pv', p: 'longpid0001', u: long, r: 'https://' + 'very-long-referrer-host-name-'.repeat(3) + 'example.com/some/path', w: 390, um: 'cpc-' + 'm'.repeat(40), uc: 'winter-campaign-' + 'c'.repeat(60), us: 'google-' + 'g'.repeat(40) })
    await send({ t: 'hb', p: 'longpid0001', u: long, d: 9000, s: 80 })
    await send({ t: 'out', p: 'longpid0001', u: long, x: 'www.' + 'b'.repeat(70) + '.co.il/product/' + 'p'.repeat(60) })
    await send({ t: 'gl', p: 'longpid0001', u: long, x: 'g'.repeat(100) })
    await send({ t: 'srch', p: 'longpid0001', u: long, x: 'q'.repeat(78), n: 0 })
    await send({ t: 'nf', p: 'longpid0002', u: '/old/' + 'wp-content-'.repeat(15), r: 'https://' + 'x'.repeat(70) + '.com/' })
    await a.request.post(`${BASE}/api/ask`, { data: { question: 'diabetes ' + 'w'.repeat(700), lang: 'he', sid: 'long-sid', history: [] }, headers: { origin: BASE, 'content-type': 'application/json', 'user-agent': H['user-agent'] } })
    await p.goto(`${BASE}/admin/users`); await p.fill('form.ad-row input[name=email]', 'l'.repeat(60) + '@' + 'd'.repeat(40) + '.example.test'); await p.click('form.ad-row button'); await p.waitForLoadState('networkidle') }
  // ---- yesterday: the time filter everywhere ------------------------------------------------------------------------------------------
  { const H2 = { origin: BASE, 'content-type': 'text/plain', 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36', 'x-vercel-ip-city': 'Haifa', 'x-vercel-ip-country': 'IL' }
    const sendY = (o) => a.request.post(`${BASE}/api/c5/e`, { data: JSON.stringify({ ...o, bd: 1 }), headers: H2 })
    await sendY({ t: 'pv', p: 'ydaypid0001', u: '/yday-only', r: 'https://yday-referrer.example.org/', w: 1280 }); await sendY({ t: 'out', p: 'ydaypid0001', u: '/yday-only', x: 'yday.example.com/shop' })
    const sel = async () => (await p.locator('nav[aria-label="טווח זמן"] a[aria-current]').first().innerText())
    await p.goto(`${BASE}/admin?d=yesterday`); const yt = await p.locator('main').innerText()
    ok(await sel() === 'אתמול' && /\/yday-only/.test(yt) && /yday-referrer\.example\.org/.test(yt) && /מגמה: אתמול מול שלשום/.test(yt), 'dashboard "yesterday": highlighted, shows yesterday\'s page and referrer, hourly trend against the day before')
    ok(await p.locator('.lc').first().evaluate((e) => JSON.parse(e.dataset.points).length === 24 && JSON.parse(e.dataset.points).every((x) => x.v !== null)), 'dashboard "yesterday": all 24 hours are filled in (none are "not yet")')
    ok(await p.locator('.pcard').count() === 4 && /אתמול/.test(await p.locator('.pcard').nth(1).innerText()), 'dashboard has a card for yesterday')
    await p.goto(`${BASE}/admin?d=today`); ok(!/\/yday-only|yday-referrer/.test(await p.locator('main').innerText()), 'dashboard "today" does not include yesterday\'s traffic')
    await p.goto(`${BASE}/admin/behavior?d=yesterday`); ok(await sel() === 'אתמול' && /yday\.example\.com/.test(await p.locator('main').innerText()), 'behaviour "yesterday" shows yesterday\'s clicks out')
    await p.goto(`${BASE}/admin/behavior?d=today`); ok(!/yday\.example\.com/.test(await p.locator('main').innerText()), 'behaviour "today" does not')
    await p.goto(`${BASE}/admin/heatmap?d=yesterday`); ok(await sel() === 'אתמול' && /yday-only/.test(await p.locator('main').innerHTML()), 'heat map "yesterday": filter and page list')
    await p.goto(`${BASE}/admin/chat?d=yesterday`); ok(await sel() === 'אתמול', 'chat "yesterday": filter highlighted')
    await p.goto(`${BASE}/admin/subscribers?d=yesterday`); const sy = await p.locator('main').innerText()
    ok(/y@example\.test/.test(sy) && !/b@example\.test|a@example\.test/.test(sy) && /אתמול/.test(await p.locator('.ad-kpi.sel').innerText()), 'subscribers "yesterday": only yesterday\'s joins, figure highlighted')
    const ye = await p.request.get(`${BASE}/api/admin/subscribers-export?d=yesterday`); ok(ye.status() === 200 && /new-yesterday/.test(ye.headers()['content-disposition'] ?? ''), 'Excel export honours "yesterday"')
    { const { writeFileSync } = await import('node:fs'); const { execFileSync } = await import('node:child_process'); writeFileSync('/tmp/c5-subs-y.xlsx', await ye.body())
      ok(execFileSync('python3', ['-c', "import openpyxl;ws=openpyxl.load_workbook('/tmp/c5-subs-y.xlsx').active;print(ws.max_row,ws.cell(2,1).value)"]).toString().trim() === '2 y@example.test', 'Excel for "yesterday" has exactly yesterday\'s joiner') }
    const heat = await (await p.request.get(`${BASE}/api/admin/heat?path=/yday-only&device=desktop&d=yesterday`)).json(); ok(heat.views === 1, 'heat API understands "yesterday"') }
  // ---- mobile: header menu + no sideways overflow on any admin page ---------------------------------------------------------------
  { const state = await p.context().storageState(); const mc = await browser.newContext({ storageState: state, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); const mp = await mc.newPage()
    await mp.goto(`${BASE}/admin`); await mp.waitForTimeout(500)
    ok(await mp.locator('.ad-burger').isVisible() && !(await mp.locator('.ad-bar nav').isVisible()), 'mobile: header shows the menu button, the links are folded away')
    await mp.screenshot({ path: '/tmp/claude-0/-home-user-category5-website/f29084dd-6583-5ae2-ae21-70c3bc202f8a/scratchpad/m_closed.png' })
    await mp.click('.ad-burger'); await mp.waitForTimeout(300)
    ok(await mp.locator('.ad-bar nav a').first().isVisible() && (await mp.locator('.ad-burger').getAttribute('aria-expanded')) === 'true', 'mobile: the menu button opens the links panel')
    await mp.screenshot({ path: '/tmp/claude-0/-home-user-category5-website/f29084dd-6583-5ae2-ae21-70c3bc202f8a/scratchpad/m_open.png' })
    await mp.keyboard.press('Escape'); await mp.waitForTimeout(200); ok(!(await mp.locator('.ad-bar nav').isVisible()), 'mobile: Escape closes the menu')
    await mp.click('.ad-burger'); await mp.click('.ad-bar nav a[href="/admin/behavior"]'); await mp.waitForLoadState('networkidle'); ok(mp.url().includes('/admin/behavior') && /התנהגות/.test(await mp.locator('.ad-here').innerText()), 'mobile: a link navigates and the bar names the current section')
    const bad = []
    for (const vw of [390, 360]) { await mp.setViewportSize({ width: vw, height: 800 })
    for (const path of ['/admin', '/admin?d=yesterday', '/admin?d=30', '/admin/behavior', '/admin/behavior?d=30', '/admin/heatmap', '/admin/chat', '/admin/chat?d=30&f=all', '/admin/chat/answers', '/admin/subscribers', '/admin/subscribers?d=all', '/admin/reports', '/admin/users', '/admin/exclusions', '/admin/audit']) {
      await mp.goto(`${BASE}${path}`); await mp.waitForTimeout(700)
      const over = await mp.evaluate(() => { const w = document.documentElement.clientWidth; const off = []; document.querySelectorAll('main *').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width > 0 && (r.right > w + 1 || r.left < -1) && !e.closest('.ad-scroll, .leaflet-container, .lc-tip, [hidden], details:not([open]) > *:not(summary)')) off.push(e.tagName.toLowerCase() + '.' + (e.className && e.className.baseVal === undefined ? String(e.className).split(' ')[0] : '') + ' ' + Math.round(r.left) + '..' + Math.round(r.right)) }); return { scroll: document.documentElement.scrollWidth, w, off: off.slice(0, 4) } })
      if (over.scroll > over.w + 1 || over.off.length) bad.push(`${vw}px ${path}: scrollWidth ${over.scroll}/${over.w} ${over.off.join(' | ')}`)
      if (vw === 390 && (path === '/admin' || path === '/admin/subscribers?d=all' || path === '/admin/users' || path === '/admin/chat')) await mp.screenshot({ path: `/tmp/claude-0/-home-user-category5-website/f29084dd-6583-5ae2-ae21-70c3bc202f8a/scratchpad/m_${path.replace(/[^a-z]/gi, '_')}.png`, fullPage: true })
    }
    }
    ok(bad.length === 0, 'mobile: no admin page overflows sideways' + (bad.length ? ' -> ' + bad.join(' ;; ') : ''))
    await mc.close() }
  await p.goto(`${BASE}/admin/users`); await p.click('button:has-text("התנתקות")'); await p.waitForLoadState('networkidle'); ok(p.url().includes('/admin/login'), 'logout works')
} catch (e) { console.error(e); failed++ } finally { await browser.close(); dev.kill(); mock.close() }
console.log(failed ? `\n${failed} FAILED` : '\nall passed'); if (failed) console.log(log.slice(-2500)); process.exit(failed ? 1 : 0)
