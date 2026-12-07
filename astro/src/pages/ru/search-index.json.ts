// Prerendered Russian search index (the Hebrew one is /search-index.json).
import type { APIRoute } from 'astro'
import { buildSearchDocs, SEARCH_SYNONYMS_EN, SEARCH_BLOCKED } from '@/c5/search/index'
export const prerender = true
export const GET: APIRoute = async () =>
  new Response(JSON.stringify({ docs: await buildSearchDocs('ru'), synonyms: SEARCH_SYNONYMS_EN, blocked: SEARCH_BLOCKED }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } })
