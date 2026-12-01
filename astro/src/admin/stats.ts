// Aggregations for the admin dashboards. All ranges are whole Israeli calendar days (events.day).
// "Visitors" is the number of distinct (day, visitor) pairs: the visitor id rotates daily by
// design, so the same person on two days counts twice.
import { q } from './db'

import { RANGES, parseRange, win, type Range } from './range'
export { RANGES, parseRange }
const num = (v: unknown) => Number(v ?? 0)

export async function overview(r: Range) {
  const W = win(r)
  const [k] = await q(`SELECT count(*) AS pv, count(DISTINCT (day, vid)) AS visitors,
      avg(NULLIF(dwell_ms,0)) AS dwell, avg(NULLIF(scroll,0)) AS scroll
    FROM events WHERE type='pv' AND ${W}`)
  const daily = await q(`SELECT day::text AS day, count(*) AS pv, count(DISTINCT vid) AS visitors FROM events WHERE type='pv' AND ${W} GROUP BY day ORDER BY day`)
  const sources = await q(`SELECT source, count(*) AS n FROM (SELECT DISTINCT day, vid, source FROM events WHERE type='pv' AND source <> 'internal' AND ${W}) t GROUP BY source ORDER BY n DESC`)
  const referrers = await q(`SELECT ref_host, count(*) AS n FROM events WHERE type='pv' AND ref_host IS NOT NULL AND ${W} GROUP BY ref_host ORDER BY n DESC LIMIT 10`)
  const campaigns = await q(`SELECT COALESCE(utm_source,'(gclid / ללא)') AS s, COALESCE(utm_medium,'—') AS m, COALESCE(utm_campaign,'—') AS c, count(*) AS n
    FROM events WHERE type='pv' AND source='campaign' AND ${W} GROUP BY 1,2,3 ORDER BY n DESC LIMIT 10`)
  const pages = await q(`SELECT path, count(*) AS pv, count(DISTINCT (day, vid)) AS visitors, avg(NULLIF(dwell_ms,0)) AS dwell, avg(NULLIF(scroll,0)) AS scroll
    FROM events WHERE type='pv' AND ${W} GROUP BY path ORDER BY pv DESC LIMIT 15`)
  const devices = await q(`SELECT device, count(DISTINCT (day, vid)) AS n FROM events WHERE type='pv' AND ${W} GROUP BY device ORDER BY n DESC`)
  const countries = await q(`SELECT COALESCE(country,'?') AS country, count(DISTINCT (day, vid)) AS n FROM events WHERE type='pv' AND ${W} GROUP BY 1 ORDER BY n DESC LIMIT 8`)
  return {
    pv: num(k.pv), visitors: num(k.visitors), dwell: k.dwell == null ? null : Math.round(num(k.dwell) / 1000), scroll: k.scroll == null ? null : Math.round(num(k.scroll)),
    daily: daily.map((r) => ({ day: r.day as string, pv: num(r.pv), visitors: num(r.visitors) })),
    sources: sources.map((r) => ({ source: r.source as string, n: num(r.n) })),
    referrers: referrers.map((r) => ({ host: r.ref_host as string, n: num(r.n) })),
    campaigns: campaigns.map((r) => ({ s: r.s as string, m: r.m as string, c: r.c as string, n: num(r.n) })),
    pages: pages.map((r) => ({ path: r.path as string, pv: num(r.pv), visitors: num(r.visitors), dwell: r.dwell == null ? null : Math.round(num(r.dwell) / 1000), scroll: r.scroll == null ? null : Math.round(num(r.scroll)) })),
    devices: devices.map((r) => ({ device: r.device as string, n: num(r.n) })),
    countries: countries.map((r) => ({ country: r.country as string, n: num(r.n) })),
  }
}

export async function behavior(r: Range) {
  const W = win(r)
  const out = await q(`SELECT target, count(*) AS n, count(DISTINCT path) AS pages FROM events WHERE type='out' AND ${W} GROUP BY target ORDER BY n DESC LIMIT 20`)
  const outFrom = await q(`SELECT path, count(*) AS n FROM events WHERE type='out' AND target NOT IN ('tel','mailto','whatsapp') AND ${W} GROUP BY path ORDER BY n DESC LIMIT 10`)
  const search = await q(`SELECT target, count(*) AS n, round(avg(n))::int AS results FROM events WHERE type='srch' AND target IS NOT NULL AND n > 0 AND ${W} GROUP BY target ORDER BY count(*) DESC LIMIT 20`)
  const zero = await q(`SELECT target, count(*) AS n FROM events WHERE type='srch' AND n = 0 AND ${W} GROUP BY target ORDER BY n DESC LIMIT 20`)
  const [blocked] = await q(`SELECT count(*) AS n FROM events WHERE type='srch' AND n = -1 AND ${W}`)
  const nf = await q(`SELECT path, count(*) AS n, mode() WITHIN GROUP (ORDER BY ref_host) AS ref FROM events WHERE type='nf' AND ${W} GROUP BY path ORDER BY n DESC LIMIT 20`)
  const gl = await q(`SELECT target, count(*) AS n FROM events WHERE type='gl' AND ${W} GROUP BY target ORDER BY n DESC LIMIT 14`)
  return {
    out: out.map((r) => ({ target: r.target as string, n: num(r.n), pages: num(r.pages) })),
    outFrom: outFrom.map((r) => ({ path: r.path as string, n: num(r.n) })),
    search: search.map((r) => ({ q: r.target as string, n: num(r.n), results: num(r.results) })),
    zero: zero.map((r) => ({ q: r.target as string, n: num(r.n) })),
    blocked: num(blocked.n),
    nf: nf.map((r) => ({ path: r.path as string, n: num(r.n), ref: (r.ref as string | null) ?? null })),
    gl: gl.map((r) => ({ id: r.target as string, n: num(r.n) })),
  }
}
