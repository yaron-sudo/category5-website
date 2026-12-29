// Only the site's own origins (and this project's Vercel previews): a wildcard *.vercel.app would let any site
// on that host call these endpoints from a visitor's browser (security review, 30.11.2026).
export const ALLOWED_ORIGIN = /^https:\/\/((www\.)?ethical-supplements\.com|(www\.)?category-5\.xyz|category5-website[a-z0-9-]*\.vercel\.app)$|^http:\/\/localhost(:\d+)?$/
