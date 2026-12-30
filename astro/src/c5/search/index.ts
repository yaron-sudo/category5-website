// Build-time search index: every product and article with the fields the engine ranks.
// Sources: catalog (names, intro, benefits, usage, keywords), the knowledge files (aliases,
// ingredient section), labels, highlights, needs, research ingredient names; articles
// (title, Latin name, excerpt, headings, tags, body). Extra words: content/searchKeywords.ts.
import { getCatalog } from '@/c5/content/catalog'
import { productHref } from '@/c5/content/products'
import { PRODUCT_SUMMARIES } from '@/c5/content/summaries'
import { imageFit, imageFeather } from '@/c5/content/imageFit'
import { imgSet, cardSizes, thumb } from '@/c5/content/thumbs'
import { SERIES, NEEDS } from '@/c5/data'
import { NEED_CONTENT } from '@/c5/content/needs'
import { HIGHLIGHTS, HIGHLIGHT_LABELS } from '@/c5/content/highlights'
import { articlesFor } from '@/c5/content/articles'
import { localizeProduct, productTitle, productSummary, HIGHLIGHT_LABELS_EN, KOSHER_EN } from '@/c5/content/en'
import { HIGHLIGHT_LABELS_AR, KOSHER_AR } from '@/c5/content/ar'
import { HIGHLIGHT_LABELS_RU, KOSHER_RU } from '@/c5/content/ru'
import { localePath, type Lang } from '@/c5/i18n'
import { seriesName, needLabel } from '@/c5/data'
import { PRODUCT_KEYWORDS, ARTICLE_KEYWORDS, SYNONYMS } from '@/c5/content/searchKeywords'
import { BLOCKED_TERMS } from '@/c5/content/searchBlocked'
import { productResearch } from '@/c5/knowledge/research'
import { parseKnowledge, stripTags } from '@/c5/knowledge/parse'

const KNOWLEDGE = import.meta.glob<string>('../knowledge/products/*.md', { query: '?raw', import: 'default', eager: true })
const know = new Map(Object.entries(KNOWLEDGE).map(([p, src]) => [p.split('/').pop()!.replace(/\.md$/, ''), parseKnowledge(src)]))

export interface SearchDoc {
  id: string; kind: 'product' | 'article'; title: string; href: string; image?: string; meta?: string
  /** Smaller copies of the photo (srcset / sizes for the search cards, one 640px copy for the live rows). */
  srcset?: string; sizes?: string; thumb?: string
  /** Product cards (same as ProductCard): short description, new-pack tag, image framing. */
  summary?: string; newPack?: boolean; comingSoon?: boolean; fit?: string; feather?: boolean
  fields: { name: string; keywords: string; ingredients: string; text: string; body: string }
}

const HEB = /[\u0590-\u05FF]/
/** English index: Latin-script words only (brand names, ingredients, translated labels), so a Hebrew word never matches here. */
const latin = (xs: Array<string | undefined>) => xs.filter((x): x is string => !!x && !HEB.test(x))

export async function buildSearchDocs(lang: Lang = 'he'): Promise<SearchDoc[]> {
  const en = lang !== 'he'
  const docs: SearchDoc[] = []
  for (const p0 of await getCatalog()) {
    const p = localizeProduct(p0, lang)
    const k = know.get(p.slug)
    const series = SERIES.find((s) => s.slug === p.series)
    const needs = NEEDS.filter((n) => NEED_CONTENT[n.slug]?.products.includes(p.slug)).map((n) => needLabel(n, lang))
    // Ingredient names only — the first cell of each table row of the knowledge section
    // (never its prose, so no free text reaches the product index).
    const ing = (k?.sections.find((s) => s.title === 'רכיבים וכמויות')?.body ?? '')
      .split('\n').filter((l) => l.trim().startsWith('|'))
      .map((l) => l.split('|')[1]?.trim() ?? '').filter((c) => c && c !== 'רכיב' && !/^-+$/.test(c)).join(' ')
    const research = productResearch(p.slug).map((r) => r.name).join(' ')
    const labelIng = [p.label?.ingredients, p.label?.title, ...(p.label?.table?.rows.map((r) => r[0]) ?? [])].filter(Boolean).join(' ')
    const hl = HIGHLIGHTS[p.slug]
    const traits = hl ? HIGHLIGHT_LABELS.filter(([k2]) => hl.is.includes(k2)).map(([k2, l]) => (en ? (lang === 'ar' ? HIGHLIGHT_LABELS_AR[k2] : lang === 'ru' ? HIGHLIGHT_LABELS_RU[k2] : undefined) || HIGHLIGHT_LABELS_EN[k2] : l)).concat(hl.kosher ? (en ? (lang === 'ar' ? ['kosher', 'كاشير', (KOSHER_AR[hl.kosher] || KOSHER_EN[hl.kosher]) ?? ''] : lang === 'ru' ? ['kosher', 'кошерный', (KOSHER_RU[hl.kosher] || KOSHER_EN[hl.kosher]) ?? ''] : ['kosher', KOSHER_EN[hl.kosher] ?? '']) : ['כשר', hl.kosher]) : []).join(' ') : ''
    docs.push({
      id: p.slug, kind: 'product', title: p.title, href: localePath(productHref(p), lang), image: p.image, meta: series ? seriesName(series, lang) : undefined,
      summary: productSummary(p.slug, PRODUCT_SUMMARIES[p.slug], lang), newPack: !!p.newPack, comingSoon: !!p.comingSoon, fit: await imageFit(p.image), feather: imageFeather(p.image),
      ...await (async () => { const fit = await imageFit(p.image); const s = await imgSet(p.image, cardSizes(fit, { mid: '260px', wide: '240px' })); return { srcset: s.srcset, sizes: s.sizes, thumb: thumb(p.image) } })(),
      fields: {
        name: en ? latin([p.title, p.fullTitle, ...(k?.aliases ?? []), p.slug.replace(/-/g, ' ')]).join(' ') : [p.title, p.fullTitle, ...(k?.aliases ?? []), p.slug.replace(/-/g, ' ')].filter(Boolean).join(' '),
        keywords: en ? [...latin([...(p0.keywords ?? []), ...(PRODUCT_KEYWORDS[p.slug] ?? [])]), ...needs, series ? seriesName(series, lang) : ''].join(' ') : [...(p.keywords ?? []), ...(PRODUCT_KEYWORDS[p.slug] ?? []), ...needs, series?.name ?? ''].join(' '),
        ingredients: en ? latin([labelIng]).join(' ') : [stripTags(ing), labelIng, research].join(' '),
        // Products are searchable by curated fields only (legal: no condition words from
        // descriptions can surface a product). Intro / benefits / usage are not indexed.
        text: traits,
        body: '',
      },
    })
  }
  for (const a of articlesFor(lang)) {
    const heads = a.body.filter((b): b is { h2: string } => 'h2' in b).map((b) => b.h2).join(' ')
    const text = a.body.filter((b): b is { p: string } => 'p' in b).map((b) => b.p).join(' ')
    docs.push({
      id: a.slug, kind: 'article', title: a.title, href: localePath(`/articles/${a.slug}`, lang), image: a.image, meta: a.latin,
      fields: {
        name: [a.title, a.latin].filter(Boolean).join(' '),
        keywords: [...(a.tags ?? []), ...(en ? latin(ARTICLE_KEYWORDS[a.slug] ?? []) : ARTICLE_KEYWORDS[a.slug] ?? [])].join(' '),
        ingredients: a.latin ?? '',
        text: [a.excerpt, heads].join(' '),
        body: text.slice(0, 1500),
      },
    })
  }
  return docs
}

export const SEARCH_SYNONYMS = SYNONYMS
/** English: no synonym groups yet (everyday-phrase expansion is Hebrew-only); names, ingredients, tags and article text are matched directly. */
export const SEARCH_SYNONYMS_EN: typeof SYNONYMS = []
export const SEARCH_BLOCKED = BLOCKED_TERMS
