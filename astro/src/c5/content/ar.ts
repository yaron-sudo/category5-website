// Arabic content of the site (mirrors c5/content/en.ts: same shapes, `_AR` names). Filled by the Arabic translation pass.
// Missing entries fall back to the English text (see l10n.ts), never to Hebrew.
import type { Product } from './products'

export const SERIES_NAMES_AR: Record<string, string> = {}
export const NEED_LABELS_AR: Record<string, string> = {}
export const SERIES_INTRO_AR: Record<string, string[]> = {}
export const SERIES_INTRO_PLACEHOLDER_AR = ''
export const PRODUCT_TITLE_PLACEHOLDER_AR = ''
export const NEED_INTRO_AR: Record<string, string[]> = {}
export const NEED_INTRO_PLACEHOLDER_AR = ''
import TITLES from './ar/titles.json'
export const PRODUCT_TITLES_AR: Record<string, string> = TITLES.titles
export const PRODUCT_SUMMARIES_AR: Record<string, string> = TITLES.summaries
export const GLOSSARY_AR: Array<{ id: string; term: string; text: string; match: string[] }> = []
export const HIGHLIGHT_LABELS_AR: Record<string, string> = {}
export const KOSHER_AR: Record<string, string> = {}
export const PRODUCT_PLACEHOLDERS_AR = { intro: '', contains: '', bullet: '', details: '', legal: '' }
export const ABOUT_AR: string[] = []
export const HOME_ARTICLES_AR: Record<string, { title: string; excerpt: string }> = {}
export const FOOTER_LEGAL_NOTE_AR = ''
export const BLOCKED_MESSAGE_AR = ''
export const ARTICLE_TAGS_AR: Record<string, string> = {"צמחים": "أعشاب ونباتات", "עיכול": "الهضم", "שינה ורוגע": "النوم والهدوء", "נוגדי חמצון": "مضادات الأكسدة", "קוגניציה וזיכרון": "الإدراك والذاكرة", "פרוביוטיקה": "البروبيوتيك", "חורף וחסינות": "الشتاء والمناعة", "מפרקים ותנועה": "المفاصل والحركة", "מינרלים": "المعادن", "ויטמינים": "الفيتامينات", "לב וכלי דם": "القلب والأوعية الدموية", "בריאות האישה": "صحة المرأة", "עיניים": "العيون", "בריאות הגבר": "صحة الرجل", "אנרגיה וחילוף חומרים": "الطاقة والتمثيل الغذائي"}
export const ARTICLE_CLOSING_AR =
  'يتناول المقال المادة الخام والدراسات التي أُجريت عليها، ولا يتطرق إلى منتج بعينه. المعلومات مقدَّمة للاطلاع فقط، وليست توصية طبية ولا بديلًا عن استشارة الطبيب أو الصيدلي. المكمّل الغذائي ليس دواءً.'
export const ARTICLE_TAG_LABEL_AR = 'مراجعة مكوّن'
import A11Y from './ar/a11y.json'
export const A11Y_AR: Record<string, string> = A11Y
/** Product overlays (c5/content/ar/products-N.json), keyed by slug. */
const OVERLAY_FILES = import.meta.glob('./ar/products-*.json', { eager: true, import: 'default' }) as Record<string, Record<string, Partial<Product>>>
export const PRODUCT_OVERLAY_AR: Record<string, Partial<Product>> = Object.assign({}, ...Object.values(OVERLAY_FILES))
/** Store directory (c5/content/ar/stores.json), keyed by store id. */
const STORE_FILES = import.meta.glob('./ar/stores.json', { eager: true, import: 'default' }) as Record<string, Record<string, { name: string; city: string; address: string }>>
export const STORES_AR: Record<string, { name: string; city: string; address: string }> = Object.assign({}, ...Object.values(STORE_FILES))
