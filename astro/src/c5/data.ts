// Category 5 — shared site data, exactly as defined in BRIEF.md (do not add entries).

export interface Series { slug: string; name: string; nameEn: string; color: string; icon: string; iconWhite: string; banner: string; bannerMobile?: string }
/** BRIEF §1 routes + §2 series colours. Order = header, home grid, footer. */
export const SERIES: Series[] = [
  { slug: 'vitamins-minerals', nameEn: 'Vitamins & Minerals', name: 'ויטמינים ומינרלים', color: '#003e21', icon: '/assets/icons/series-vitamins-minerals.svg', iconWhite: '/assets/icons/series-vitamins-minerals-white.svg', banner: '/assets/banners/series-vitamins-minerals-v2.jpg', bannerMobile: '/assets/banners/series-vitamins-minerals-v2-mobile.jpg' },
  { slug: 'plants', nameEn: 'Botanicals', name: 'צמחים', color: '#d5a425', icon: '/assets/icons/series-plants.svg', iconWhite: '/assets/icons/series-plants-white.svg', banner: '/assets/banners/series-plants.jpg', bannerMobile: '/assets/banners/series-plants-mobile.jpg' },
  { slug: 'probiotics', nameEn: 'Probiotics', name: 'פרוביוטיקה', color: '#85bbe6', icon: '/assets/icons/series-probiotics.svg', iconWhite: '/assets/icons/series-probiotics-white.svg', banner: '/assets/banners/series-probiotics.jpg', bannerMobile: '/assets/banners/series-probiotics-mobile.jpg' },
  { slug: 'professional', nameEn: 'Professional Series', name: 'הסדרה המקצועית', color: '#4d0333', icon: '/assets/icons/series-professional.svg', iconWhite: '/assets/icons/series-professional-white.svg', banner: '/assets/banners/series-professional.jpg', bannerMobile: '/assets/banners/series-professional-mobile.jpg' },
]
import type { Lang } from './i18n'
import { SERIES_NAMES_AR, NEED_LABELS_AR } from './content/ar'
import { SERIES_NAMES_RU, NEED_LABELS_RU } from './content/ru'
export const seriesName = (s: Series, lang: Lang) => (lang === 'he' ? s.name : lang === 'ar' ? SERIES_NAMES_AR[s.slug] || s.nameEn : lang === 'ru' ? SERIES_NAMES_RU[s.slug] || s.nameEn : s.nameEn)
export const needLabel = (n: Need, lang: Lang) => (lang === 'he' ? n.label : lang === 'ar' ? NEED_LABELS_AR[n.slug] || n.labelEn : lang === 'ru' ? NEED_LABELS_RU[n.slug] || n.labelEn : n.labelEn)
export const seriesHref = (s: Series) => `/series/${s.slug}`

export interface Need { slug: string; label: string; labelEn: string }
/** BRIEF §1 /needs/[slug] + §3 mega menu order. */
export const NEEDS: Need[] = [
  { slug: 'healthy-winter', labelEn: 'Healthy Winter', label: 'חורף בריא' },
  { slug: 'women', labelEn: 'Women', label: 'נשים' },
  { slug: 'men', labelEn: 'Men', label: 'גברים' },
  { slug: 'sport', labelEn: 'Sport & Movement', label: 'ספורט ותנועה' },
  { slug: 'kids', labelEn: 'Kids', label: 'ילדים' },
  { slug: 'seniors', labelEn: 'Seniors', label: 'הגיל השלישי' },
]
export const needHref = (n: Need) => `/needs/${n.slug}`
/** The two "מומלץ" tiles of the needs mega menu (mockups/Header.dc.html). */
export const FEATURED_NEEDS = ['healthy-winter', 'sport']

export const CONTACT = {
  whatsapp: '053-932-5888',
  whatsappIntl: '972539325888',
  email: 'info@ethical-supplements.com',
  // BRIEF §17: Instagram and Facebook links supplied by the client (22.11.2026).
  instagram: 'https://www.instagram.com/category.5.es/',
  facebook: 'https://www.facebook.com/category5ethical',
}

/** BRIEF §4.3: legal note, taken verbatim from the footer of the current site (ethical-supplements.com). */
export const FOOTER_LEGAL_NOTE =
  '*ט.ל.ח, כל המידע הנמצא באתר ניתן למטרות חינוכיות בלבד, אינו מהווה תחליף לייעוץ, טיפול, אבחון והשגחה של רופא מוסמך, ואינו ערוך או מעוצב כדי לקדם או לפרסם שיטות ריפוי או מוצרים מסוימים. אין להשתמש בתוכן האתר למטרות אבחון או טיפול של בעיות בריאות או מחלות.יש לקרוא בזהירות את המידע המסופק על המוצרים המפורסמים או מקודמים באתר. אם יש חשש לבעיה רפואית כלשהי, עליך לפנות מיד לרופא המטפל ולפעול לפי הנחיותיו ולא להסתמך בצורה כלשהי על תכני האתר או המוצרים המופיעים בו כתחליף לטיפול על ידי רופא מוסמך. מוסכם עליך כי לא תסרב/י, בכל תנאי שהוא, לקבלת ייעוץ רפואי מקצועי, או תדחה/י חיפוש של ייעוץ כזה כתוצאה ממתן אמון בלתי מסויג בתוכן כלשהוא באתר. מתן אמון בלתי מסויג בתוכן כלשהוא באתר הוא סיכון שכולו שלך ובאחריותך. תוכן באתר הקשור להשלמות תזונתיות, לא נבחן או אושר על ידי משרד הבריאות. מוסכם שעליך להתייעץ עם הרופא או המטפל לפני תחילת שימוש בהשלמות תזונתיות. התמונות המוצגות באתר הינן להמחשה בלבד ויתכנו שינויים בין התמונה למוצר בפועל. יתכנו טעויות או אי התאמות במידע או אי התאמות במרכיבי המוצר. הנתונים המדויקים מופיעים על גבי המוצר עצמו ויש לבדוק שוב את הנתונים על גבי אריזת המוצר לפני השימוש.'

/** English version of the footer legal note (translation of FOOTER_LEGAL_NOTE). */
export const FOOTER_LEGAL_NOTE_EN =
  '*Errors and omissions excepted. All information on this site is provided for educational purposes only. It is not a substitute for the advice, treatment, diagnosis or supervision of a licensed physician, and is not edited or designed to promote or advertise particular healing methods or products. The content of this site must not be used to diagnose or treat health problems or diseases. Please read carefully the information provided about the products published or promoted on this site. If you have any concern about a medical problem, you should consult your treating physician immediately and follow their instructions, and you must not rely in any way on the content of this site or the products featured on it as a substitute for treatment by a licensed physician. You agree that you will not, under any circumstances, refuse to seek professional medical advice, or delay seeking it, as a result of placing unreserved trust in any content on this site. Placing unreserved trust in any content on this site is entirely your own risk and responsibility. Content on this site relating to nutritional supplements has not been reviewed or approved by the Ministry of Health. You agree that you should consult your physician or practitioner before you begin using nutritional supplements. The images shown on this site are for illustration only, and the image may differ from the actual product. Errors or discrepancies may occur in the information or in the product ingredients. The exact details appear on the product itself, and you should check them again on the product packaging before use.'

/** BRIEF §10 — the 14 glossary terms (ids + explanations copied from mockups/Glossary.dc.html). */
export const GLOSSARY: Array<{ id: string; term: string; text: string }> = [
  { id: 'liposome', term: 'ליפוזום', text: 'בועית זעירה העשויה משכבה כפולה של פוספוליפידים — אותם חומרים שמהם בנויים קרומי התאים. בתוספי תזונה משתמשים בליפוזומים כדי לעטוף את החומר הפעיל, להגן עליו במערכת העיכול ולסייע בספיגתו.' },
  { id: 'bioavailability', term: 'זמינות ביולוגית', text: 'החלק מתוך החומר הפעיל שנספג ומגיע למחזור הדם, וכך זמין לשימוש הגוף. היא מושפעת מהצורה הכימית של הרכיב, מהפורמולציה ומגורמים אישיים.' },
  { id: 'active-ingredient', term: 'חומר פעיל', text: 'הרכיב במוצר שאחראי להשפעה המיועדת שלו — בניגוד לרכיבי עזר כמו חומרי מילוי או מעטפת הכמוסה.' },
  { id: 'clinically-tested', term: 'חומר גלם שנבדק קלינית', text: 'חומר גלם, לרוב ממותג, שנבחן במחקרים קליניים בבני אדם במינון ובצורה מוגדרים.' },
  { id: 'bisglycinate', term: 'ביסגליצינאט', text: 'צורה של מינרל (למשל מגנזיום או ברזל) הקשור לשתי מולקולות של חומצת האמינו גליצין. צורה זו נחשבת עדינה למערכת העיכול ובעלת ספיגה טובה.' },
  { id: 'citrate', term: 'ציטראט', text: 'מלח של מינרל עם חומצת לימון. צורה מסיסה במים, נפוצה בתוספי מגנזיום, סידן ואשלגן.' },
  { id: 'taurate', term: 'טאורט', text: 'צורה של מינרל הקשור לחומצת האמינו טאורין, למשל מגנזיום טאורט. אצטיל טאורט היא צורה קרובה שבה הטאורין עבר אצטילציה.' },
  { id: 'nanoparticles', term: 'ננו חלקיקים', text: 'חלקיקים בגודל של ננומטרים בודדים עד מאות ננומטרים. הקטנת החלקיק מגדילה את שטח הפנים שלו ועשויה להשפיע על המסיסות והספיגה.' },
  { id: 'electron-microscope', term: 'מיקרוסקופ אלקטרוני', text: 'מיקרוסקופ שמשתמש באלומת אלקטרונים במקום באור ומאפשר הגדלה של עד מיליוני מונים. משמש, בין היתר, לאימות הגודל והמבנה של חלקיקים וליפוזומים.' },
  { id: 'antioxidants', term: 'נוגדי חמצון', text: 'חומרים המסייעים לנטרל רדיקלים חופשיים — מולקולות לא יציבות שנוצרות בתהליכים טבעיים בגוף ובחשיפה לגורמים סביבתיים. דוגמאות: ויטמין C, ויטמין E ופוליפנולים.' },
  { id: 'probiotics', term: 'פרוביוטיקה', text: 'מיקרואורגניזמים חיים — "חיידקים טובים" — שבכמות מספקת עשויים להועיל לבריאות.' },
  { id: 'digestive-enzymes', term: 'אנזימי עיכול', text: 'חלבונים המפרקים את המזון למרכיבים קטנים שהגוף יכול לספוג: עמילאז לפחמימות, פרוטאז לחלבונים וליפאז לשומנים.' },
  { id: 'complex', term: 'קומפלקס', text: 'פורמולה המשלבת כמה רכיבים פעילים, או כמה צורות של אותו רכיב, במוצר אחד.' },
  { id: 'gmo-free', term: 'GMO Free', text: 'מוצר שרכיביו אינם מהונדסים גנטית.' },
]
