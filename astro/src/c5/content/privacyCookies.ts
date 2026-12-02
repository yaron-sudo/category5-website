// Privacy policy additions (client wording, 02.12.2026, modelled on altman.co.il's section 5), applied
// on top of the CMS text by pages/legal/[slug].astro:
//  • a new section "עוגיות וטכנולוגיות לאיסוף מידע" right after "שימוש במידע אישי";
//  • the last sentence of "שימוש במידע אישי" now refers to it;
//  • "עודכן לאחרונה" for the privacy page.
// The build fails if the heading or the sentence is no longer in the CMS text, so a CMS edit cannot
// silently drop these changes.
import type { LegalSection } from '@/components/c5/LegalPage.astro'

export const PRIVACY_UPDATED = '02.12.2026'
export const PRIVACY_ANCHOR_TITLE = 'שימוש במידע אישי'
export const PRIVACY_OLD_SENTENCE = 'המידע לא יימסר ללא הסכמת המשתמש, למעט במקרים בהם נדרש לפי דין.'
export const PRIVACY_NEW_SENTENCE = 'המידע לא יימסר ללא הסכמת המשתמש, למעט במקרים בהם נדרש לפי דין, וכמפורט בסעיף "עוגיות וטכנולוגיות לאיסוף מידע".'

const url = (href: string) => `<a href="${href}" dir="ltr" target="_blank" rel="noopener" style="color: #141414; overflow-wrap: anywhere">${href}</a>`

export const PRIVACY_COOKIES_SECTION: LegalSection = {
  title: 'עוגיות וטכנולוגיות לאיסוף מידע',
  htmlParagraphs: [
    'א. האתר משתמש בעוגיות (Cookies) ובטכנולוגיות דומות לצורך תפעול תקין של האתר, איסוף נתונים סטטיסטיים על השימוש בו, שיפור חוויית הגלישה, והתאמת פרסומות רלוונטיות עבורך, גם בעת גלישה באתרים ובפלטפורמות אחרים.',
    'ב. עוגיות הן קבצי טקסט קטנים שנשמרים בדפדפן. הן עשויות לכלול מידע כמו העמודים שבהם ביקרת, משך השהייה באתר, כתובת IP ומהיכן הגעת לאתר.',
    `ג. האתר משתמש בכלים של צדדים שלישיים, ובהם Meta Pixel של חברת Meta (פייסבוק ואינסטגרם), וכן Google Analytics, Google Ads ו-Google Tag Manager של חברת Google. מידע נוסף על השימוש שלהן במידע:<br>Meta: ${url('https://www.facebook.com/privacy/policies/cookies/')}<br>Google: ${url('https://policies.google.com/technologies/ads')}`,
    `ד. ניתן לחסום או למחוק עוגיות דרך הגדרות הדפדפן, ולהסיר את עצמך מפרסום מותאם בכתובות: ${url('https://accountscenter.facebook.com/ads/')} ו-${url('https://myadcenter.google.com/')}. חסימת עוגיות עלולה לפגוע בחלק מהשירותים באתר.`,
    'ה. חלק מהמידע הנאסף באמצעות כלים אלה עשוי להיות מועבר אל מחוץ לישראל ולהישמר בשרתים של החברות האמורות.',
  ],
}

/** Applies the additions to the CMS-derived sections (throws if the CMS text changed). */
export function withCookieSection(sections: LegalSection[]): LegalSection[] {
  const i = sections.findIndex((s) => s.title.trim() === PRIVACY_ANCHOR_TITLE)
  if (i < 0) throw new Error(`privacy: section "${PRIVACY_ANCHOR_TITLE}" not found — update c5/content/privacyCookies.ts`)
  const s = sections[i]
  let replaced = false
  const swap = (x: string) => (x.trim() === PRIVACY_OLD_SENTENCE ? ((replaced = true), PRIVACY_NEW_SENTENCE) : x)
  const fixed = { ...s, items: s.items?.map(swap), paragraphs: s.paragraphs?.map(swap) }
  if (!replaced) throw new Error('privacy: the sentence to replace in "שימוש במידע אישי" was not found — update c5/content/privacyCookies.ts')
  return [...sections.slice(0, i), fixed, PRIVACY_COOKIES_SECTION, ...sections.slice(i + 1)]
}
