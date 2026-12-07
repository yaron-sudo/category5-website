// Russian content of the site (mirrors c5/content/ar.ts: same shapes, `_RU` names). Filled by the Russian translation pass.
// Missing entries fall back to the English text (see l10n.ts), never to Hebrew.
import type { Product } from './products'
import TITLES from './ru/titles.json'
import A11Y from './ru/a11y.json'

export const SERIES_NAMES_RU: Record<string, string> = {}
export const NEED_LABELS_RU: Record<string, string> = {}
export const SERIES_INTRO_RU: Record<string, string[]> = {}
export const SERIES_INTRO_PLACEHOLDER_RU = ''
export const PRODUCT_TITLE_PLACEHOLDER_RU = ''
export const NEED_INTRO_RU: Record<string, string[]> = {}
export const NEED_INTRO_PLACEHOLDER_RU = ''
export const PRODUCT_TITLES_RU: Record<string, string> = TITLES.titles
export const PRODUCT_SUMMARIES_RU: Record<string, string> = TITLES.summaries
export const GLOSSARY_RU: Array<{ id: string; term: string; text: string; match: string[] }> = []
export const HIGHLIGHT_LABELS_RU: Record<string, string> = {}
export const KOSHER_RU: Record<string, string> = {}
export const PRODUCT_PLACEHOLDERS_RU = { intro: '', contains: '', bullet: '', details: '', legal: '' }
export const ABOUT_RU: string[] = []
export const HOME_ARTICLES_RU: Record<string, { title: string; excerpt: string }> = {}
export const FOOTER_LEGAL_NOTE_RU = ''
export const BLOCKED_MESSAGE_RU = ''
export const ARTICLE_TAGS_RU: Record<string, string> = {}
export const ARTICLE_CLOSING_RU = ''
export const ARTICLE_TAG_LABEL_RU = ''
export const A11Y_RU: Record<string, string> = A11Y
/** Product overlays (c5/content/ru/products-N.json), keyed by slug. */
const OVERLAY_FILES = import.meta.glob('./ru/products-*.json', { eager: true, import: 'default' }) as Record<string, Record<string, Partial<Product>>>
export const PRODUCT_OVERLAY_RU: Record<string, Partial<Product>> = Object.assign({}, ...Object.values(OVERLAY_FILES))
/** Store directory (c5/content/ru/stores.json), keyed by store id. */
const STORE_FILES = import.meta.glob('./ru/stores.json', { eager: true, import: 'default' }) as Record<string, Record<string, { name: string; city: string; address: string }>>
export const STORES_RU: Record<string, { name: string; city: string; address: string }> = Object.assign({}, ...Object.values(STORE_FILES))
