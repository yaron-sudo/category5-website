// i18n layer (BRIEF §1): Hebrew now, English-ready. UI strings live here so an
// English locale only needs a second dictionary + `lang`/`dir` on <html>.
export type Lang = 'he' | 'en'
export const DEFAULT_LANG: Lang = 'he'
export const DIR: Record<Lang, 'rtl' | 'ltr'> = { he: 'rtl', en: 'ltr' }

/** English lives under /en/…; Hebrew stays at the root. */
export const EN_PREFIX = '/en'
/** Pages that already have an English version. Everything else links to the Hebrew page until
 *  it is translated (add a prefix here when its /en page ships). '/' is the home page. */
export const EN_PAGES: string[] = ['/', '/series', '/needs', '/glossary', '/contact', '/stores', '/products', '/articles', '/search', '/legal']
const hasEn = (path: string) => EN_PAGES.some((p) => (p === '/' ? path === '/' : path === p || path.startsWith(p + '/')))

export function langOf(pathname: string): Lang {
  return pathname === EN_PREFIX || pathname.startsWith(EN_PREFIX + '/') ? 'en' : 'he'
}
/** Site path without the language prefix ('/en/stores' → '/stores', '/en' → '/'). */
export function stripLang(pathname: string): string {
  if (pathname === EN_PREFIX) return '/'
  return pathname.startsWith(EN_PREFIX + '/') ? pathname.slice(EN_PREFIX.length) : pathname
}
/** Link for a Hebrew-rooted href ('/stores', '/#about', '/search?q=x') in the given language.
 *  Pages without an English version keep their Hebrew address. */
export function localePath(href: string, lang: Lang): string {
  if (lang === 'he' || !href.startsWith('/') || href.startsWith('//')) return href
  const m = href.match(/^([^?#]*)(.*)$/)!
  const path = m[1] || '/'
  if (!hasEn(path)) return href
  return (path === '/' ? EN_PREFIX : EN_PREFIX + path) + m[2]
}
/** Where the language switch of the current page leads. */
export function switchHref(pathname: string, search: string, to: Lang): string {
  const base = stripLang(pathname)
  if (to === 'he') return base + search
  return hasEn(base) ? localePath(base, 'en') + search : EN_PREFIX
}

const he = {
  'card.newPack': 'אריזה חדשה', 'series.products': 'מוצרי הסדרה', 'need.products': 'מוצרים בתחום',
  'nav.lang': 'שפה', 'lang.he': 'עברית', 'lang.en': 'English', 'lang.heShort': 'עב', 'lang.enShort': 'EN', 'nav.skip': 'דלג לתוכן הראשי',
  'search.placeholder': 'מה תרצו לחפש? מוצר, רכיב או צורך…', 'search.go': 'חיפוש', 'search.close': 'סגירת החיפוש',
  'search.none': 'לא מצאנו תוצאות לחיפוש שלך. הקישו Enter לעוד אפשרויות.', 'search.products': 'מוצרים', 'search.articles': 'מאמרים', 'search.all': 'לכל תוצאות החיפוש',
  'brand.suffix': 'קטגוריה 5',
  'home.heroA': 'תוספי תזונה', 'home.heroB': 'שעובדים', 'home.hero2A': 'פורצי גבולות', 'home.hero2B': 'בעולם תוספי התזונה',
  'home.series': 'הסדרות', 'home.articles': 'בואו נדבר בריאות', 'home.allArticles': 'לכל המאמרים', 'home.readMore': 'קרא עוד', 'home.artNav': 'ניווט בין המאמרים',
  'home.prev': 'המאמר הקודם', 'home.next': 'המאמר הבא',
  'home.storesLead': '- מחפשים אותנו?', 'home.storesText': 'מצאו את החנויות הקרובות אליכם', 'home.storesBtn': 'לחנויות',
  'home.q': 'יש לכם שאלה?', 'home.here': 'אנחנו כאן.', 'home.leave': 'השאירו פרטים ונחזור אליכם', 'home.msgOnly': 'הודעות בלבד',
  'form.name': 'שם', 'form.phone': 'טלפון', 'form.email': 'אימייל', 'form.message': 'הודעה', 'form.send': 'שליחה',
  'home.title': 'קטגוריה 5 | תוספי תזונה אתיים | חדשנות וטכנולוגיה',
  'nav.about': 'אודות', 'nav.series': 'סדרות', 'nav.needs': 'מה הצורך', 'nav.stores': 'חנויות',
  'nav.glossary': 'עולם המושגים', 'nav.articles': 'מאמרים', 'nav.contact': 'צור קשר',
  'nav.main': 'ניווט ראשי', 'nav.search': 'חיפוש', 'nav.menu': 'תפריט', 'nav.home': 'Category 5 – לדף הבית',
  'nav.allNeeds': 'לכל התחומים', 'img': 'אימג׳', 'banner': 'באנר', 'readMore': 'קריאה נוספת', 'home': 'דף הבית',
  'footer.keepInTouch': 'בואו נהיה בקשר', 'footer.email': 'כתובת אימייל', 'footer.signup': 'הרשמה',
  'form.sentTitle': 'ההודעה נשלחה', 'form.sentText': 'תודה שפניתם אלינו. נחזור אליכם בהקדם.', 'form.again': 'לשליחת הודעה נוספת',
  'mail.copied': 'הכתובת הועתקה', 'footer.sentTitle': 'נרשמתם בהצלחה', 'footer.sentText': 'נעדכן אתכם בחדשות ובמוצרים חדשים.', 'footer.confirmTitle': 'נשאר רק לאשר', 'footer.confirmText': 'שלחנו לכם מייל עם קישור לאישור ההרשמה.',
  'footer.terms': 'תנאי שימוש', 'footer.privacy': 'מדיניות פרטיות', 'footer.accessibility': 'הצהרת נגישות', 'footer.legalTitle': 'התוויה משפטית', 'footer.legal': 'משפטי',
  'chat.open': 'דברו איתנו', 'chat.title': 'איך נוכל לעזור לכם היום?', 'chat.lang': 'שפה', 'chat.close': 'סגירה',
  'chat.inputLabel': 'הקלידו שאלה', 'chat.placeholder': 'כתבו שאלה…', 'chat.send': 'שליחה', 'a11y.open': 'נגישות',
  'chat.toProduct': 'לעמוד המוצר', 'chat.expand': 'הגדלת החלון', 'chat.shrink': 'הקטנת החלון',
  'chat.steps': 'קורא את השאלה|מחפש במידע על המוצרים|בודק את המקורות|מעבד את התשובה|בודק שנית לפני שליחה', 'chat.working': 'הצ׳אט מכין תשובה',
  'chat.productHi': 'שלום! הגעתם מעמוד המוצר **{name}**. מה תרצו לדעת עליו עוד — הרכיבים, הוראות השימוש, הכשרות או איפה אפשר להשיג אותו? ואם יש לכם שאלה אחרת, אפשר כמובן לשאול אותה כאן.',
  'chat.productCtx': 'אני בעמוד המוצר {name} ({url}). השאלות הבאות שלי עוסקות במוצר הזה, אלא אם אציין אחרת.',
  'chat.productPlaceholder': 'שאלה על {name}…',
  'chat.error': 'משהו השתבש. נסו שוב בעוד רגע.', 'chat.unavailable': 'הצ׳אט אינו זמין כרגע.', 'chat.rateLimited': 'שלחתם הרבה שאלות בזמן קצר. נסו שוב בעוד כמה דקות.',
  'chat.menu': 'תפריט השיחות',
  'chat.menuClose': 'סגירת התפריט',
  'chat.new': 'שיחה חדשה',
  'chat.mine': 'השיחות שלי',
  'chat.mineEmpty': 'עדיין אין שיחות שמורות.',
  'chat.know': 'כדאי לדעת על המוצרים שלנו',
  'chat.know1': 'תוספי תזונה שעובדים!',
  'chat.know2': 'מבוססי מחקר וטכנולוגיות חדשניות.',
  'chat.know3': 'משלבים פורמולות מורכבות המבוססות על מנגנוני פעולה בגוף.',
  'chat.know4': 'מפותחים מתוך מחויבות להגינות, הוגנות ושקיפות.',
  'chat.know5': 'מתאפיינים בעמידות ובחיי מדף ארוכים.',
  'chat.noneTitle': 'לא מצאנו תוצאות לחיפוש שלך',
  'chat.noneSub': 'אפשר לנסות מילות חיפוש אחרות או להיעזר בנו כדי למצוא את מה שחיפשת.',
  'chat.noneChat': 'יש לכם שאלה? אנחנו כאן בשבילכם.',
  'chat.noneWa': 'דברו איתנו בוואטסאפ',
  'chat.attach': 'צירוף קובץ',
  'chat.fileRemove': 'הסרת הקובץ',
  'chat.fileBig': 'הקובץ גדול מדי. אפשר לצרף קובץ עד 3MB.',
  'chat.fileType': 'אפשר לצרף תמונה, קובץ PDF או קובץ טקסט.',
  'chat.fileAsk': 'מה כתוב בקובץ שצירפתי?',
  'chat.fileTag': 'קובץ מצורף',
  'chat.mic': 'הקלטת שאלה קולית',
  'chat.micStop': 'עצירת ההקלטה',
  'chat.listening': 'מקשיב… דברו עכשיו',
  'chat.micNo': 'הדפדפן הזה אינו תומך בהקלטה קולית. אפשר להקליד את השאלה.',
  'chat.micDenied': 'לא התקבלה גישה למיקרופון.',
  'chat.aiNote': 'השיחה מתנהלת באמצעות בינה מלאכותית. המידע המוצג הוא כללי ואינו מהווה ייעוץ רפואי או תחליף להתייעצות עם איש מקצוע.',
  'chat.untitled': 'שיחה',
  'form.sent': 'נשלח', 'form.error': 'השליחה נכשלה. אפשר לנסות שוב או לכתוב לנו במייל.',
  'cc.region': 'הודעת עוגיות', 'cc.ok': 'אישור', 'cc.policy': 'מדיניות הפרטיות',
  'cc.text': 'אנו משתמשים בעוגיות (Cookies) ובכלים דומים כדי שהאתר יפעל כראוי, כדי לשפר את חוויית הגלישה וכדי להציג לך פרסומות מותאמות. המשך הגלישה באתר מהווה הסכמה לשימוש בעוגיות, כמפורט ב',
} as const
export type UiKey = keyof typeof he
const en: Partial<Record<UiKey, string>> = {
  'card.newPack': 'New pack', 'series.products': 'Series products', 'need.products': 'Products for this need',
  'nav.about': 'About', 'nav.series': 'Series', 'nav.needs': 'Shop by need', 'nav.stores': 'Stores',
  'nav.glossary': 'Glossary', 'nav.articles': 'Articles', 'nav.contact': 'Contact',
  'nav.main': 'Main navigation', 'nav.search': 'Search', 'nav.menu': 'Menu', 'nav.home': 'Category 5 – Home',
  'nav.allNeeds': 'All needs', 'img': 'Image', 'banner': 'Banner',
  'nav.lang': 'Language', 'lang.heShort': 'עב', 'nav.skip': 'Skip to main content',
  'search.placeholder': 'What are you looking for? A product, an ingredient or a need…', 'search.go': 'Search', 'search.close': 'Close search',
  'search.none': 'We found no results for your search. Press Enter for more options.', 'search.products': 'Products', 'search.articles': 'Articles', 'search.all': 'All search results',
  'brand.suffix': 'Category 5',
  'home.heroA': 'Supplements that', 'home.heroB': 'work', 'home.hero2A': 'Trailblazers', 'home.hero2B': 'in the world of dietary supplements',
  'home.series': 'Our series', 'home.articles': 'Let’s talk health', 'home.allArticles': 'All articles', 'home.readMore': 'Read more', 'home.artNav': 'Article navigation',
  'home.prev': 'Previous article', 'home.next': 'Next article',
  'home.storesLead': '– Looking for us?', 'home.storesText': 'Find the stores nearest to you', 'home.storesBtn': 'Find a store',
  'home.q': 'Have a question?', 'home.here': 'We’re here.', 'home.leave': 'Leave your details and we’ll get back to you', 'home.msgOnly': 'Messages only',
  'form.name': 'Name', 'form.phone': 'Phone', 'form.email': 'Email', 'form.message': 'Message', 'form.send': 'Send',
  'footer.keepInTouch': 'Let’s stay in touch', 'footer.email': 'Email address', 'footer.signup': 'Sign up',
  'footer.terms': 'Terms of Use', 'footer.privacy': 'Privacy Policy', 'footer.legalTitle': 'Legal notice', 'footer.legal': 'Legal',
  'home.title': 'Category 5 | Ethical Supplements | Innovation and Technology',
  'readMore': 'Further reading', 'home': 'Home',
  'chat.open': 'Talk to us', 'chat.title': 'How can we help you today?', 'chat.lang': 'Language', 'chat.close': 'Close',
  'chat.inputLabel': 'Type a question', 'chat.placeholder': 'Write a question…', 'chat.send': 'Send',
  'chat.toProduct': 'View product', 'chat.expand': 'Enlarge window', 'chat.shrink': 'Reduce window',
  'chat.steps': 'Reading your question|Searching the product information|Checking the sources|Preparing the answer|Double-checking before sending', 'chat.working': 'Preparing an answer',
  'chat.productHi': 'Hello! You came from the **{name}** product page. What would you like to know about it — ingredients, directions, kosher status or where to buy it? And if you have a different question, feel free to ask it here.',
  'chat.productCtx': 'I am on the {name} product page ({url}). My next questions are about this product unless I say otherwise.',
  'chat.productPlaceholder': 'A question about {name}…',
  'chat.error': 'Something went wrong. Please try again shortly.', 'chat.unavailable': 'Chat is not available right now.', 'chat.rateLimited': 'Too many questions in a short time. Please try again in a few minutes.',
  'chat.menu': 'Conversations menu',
  'chat.menuClose': 'Close menu',
  'chat.new': 'New conversation',
  'chat.mine': 'My conversations',
  'chat.mineEmpty': 'No saved conversations yet.',
  'chat.know': 'Good to know about our products',
  'chat.know1': 'Dietary supplements that work!',
  'chat.know2': 'Based on research and innovative technologies.',
  'chat.know3': 'Combining complex formulas based on the body’s mechanisms of action.',
  'chat.know4': 'Developed out of a commitment to integrity, fairness and transparency.',
  'chat.know5': 'Characterized by stability and a long shelf life.',
  'chat.noneTitle': 'We found no results for your search',
  'chat.noneSub': 'You can try other search words, or let us help you find what you were looking for.',
  'chat.noneChat': 'Have a question? We are here for you.',
  'chat.noneWa': 'Talk to us on WhatsApp',
  'chat.attach': 'Attach a file',
  'chat.fileRemove': 'Remove the file',
  'chat.fileBig': 'The file is too large. Files up to 3MB can be attached.',
  'chat.fileType': 'You can attach an image, a PDF or a text file.',
  'chat.fileAsk': 'What does the attached file say?',
  'chat.fileTag': 'Attached file',
  'chat.mic': 'Ask by voice',
  'chat.micStop': 'Stop recording',
  'chat.listening': 'Listening… speak now',
  'chat.micNo': 'This browser does not support voice input. You can type your question.',
  'chat.micDenied': 'Microphone access was not granted.',
  'chat.aiNote': 'This conversation is conducted by artificial intelligence. The information shown is general and is not medical advice or a substitute for consulting a professional.',
  'chat.untitled': 'Conversation',
  'footer.accessibility': 'Accessibility statement',
  'form.sentTitle': 'Message sent', 'form.sentText': 'Thank you for reaching out. We will get back to you shortly.', 'form.again': 'Send another message', 'form.error': 'Sending failed. Please try again or email us.',
  'mail.copied': 'Address copied', 'footer.sentTitle': 'You are signed up', 'footer.sentText': 'We will keep you posted on news and new products.', 'footer.confirmTitle': 'One more step', 'footer.confirmText': 'We have sent you an email with a link to confirm your signup.',
  'cc.region': 'Cookie notice', 'cc.ok': 'OK', 'cc.policy': 'privacy policy',
  'cc.text': 'We use cookies and similar tools so the site works properly, to improve your browsing experience and to show you tailored ads. By continuing to browse the site you agree to the use of cookies, as described in our ',
}
const DICT: Record<Lang, Partial<Record<UiKey, string>>> = { he, en }

export function t(key: UiKey, lang: Lang = DEFAULT_LANG): string {
  return DICT[lang][key] ?? he[key]
}
/** All strings of a locale (for client-side scripts). */
export const dict = (lang: Lang) => ({ ...he, ...DICT[lang] })

// ---- Chat languages ("דברו איתנו"): the visitor picks one; the site itself stays he / en. ----
export type ChatLang = Lang | 'ar' | 'ru' | 'fr'
export const CHAT_LANGS: Array<{ code: ChatLang; name: string; dir: 'rtl' | 'ltr' }> = [
  { code: 'he', name: 'עברית', dir: 'rtl' },
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
  { code: 'ru', name: 'Русский', dir: 'ltr' },
  { code: 'fr', name: 'Français', dir: 'ltr' },
]
const CHAT_EXTRA: Record<Exclude<ChatLang, Lang>, Partial<Record<UiKey, string>>> = {
  ar: {
    'chat.open': 'تحدثوا معنا', 'chat.title': 'كيف يمكننا مساعدتكم اليوم؟', 'chat.lang': 'اللغة', 'chat.close': 'إغلاق',
    'chat.inputLabel': 'اكتبوا سؤالاً', 'chat.placeholder': 'اكتبوا سؤالاً…', 'chat.send': 'إرسال',
    'chat.toProduct': 'إلى صفحة المنتج', 'chat.expand': 'تكبير النافذة', 'chat.shrink': 'تصغير النافذة',
    'chat.steps': 'يقرأ سؤالك|يبحث في معلومات المنتجات|يتحقق من المصادر|يُعدّ الإجابة|يتحقق مرة أخرى قبل الإرسال', 'chat.working': 'يتم إعداد الإجابة',
    'chat.productHi': 'مرحباً! وصلتم من صفحة المنتج **{name}**. ماذا تودون أن تعرفوا عنه أكثر — المكونات، طريقة الاستخدام، الكشروت أو أين يمكن شراؤه؟ وإن كان لديكم سؤال آخر، تفضلوا بطرحه هنا.',
    'chat.productCtx': 'أنا في صفحة المنتج {name} ({url}). أسئلتي التالية تخص هذا المنتج ما لم أذكر غير ذلك.',
    'chat.productPlaceholder': 'سؤال عن {name}…',
    'chat.error': 'حدث خطأ. حاولوا مرة أخرى بعد قليل.', 'chat.unavailable': 'المحادثة غير متاحة حالياً.', 'chat.rateLimited': 'أرسلتم أسئلة كثيرة في وقت قصير. حاولوا مرة أخرى بعد بضع دقائق.',
    'chat.menu': 'قائمة المحادثات',
    'chat.menuClose': 'إغلاق القائمة',
    'chat.new': 'محادثة جديدة',
    'chat.mine': 'محادثاتي',
    'chat.mineEmpty': 'لا توجد محادثات محفوظة بعد.',
    'chat.know': 'من المفيد معرفته عن منتجاتنا',
    'chat.know1': 'مكملات غذائية فعّالة!',
    'chat.know2': 'مبنية على الأبحاث والتقنيات المبتكرة.',
    'chat.know3': 'تجمع تركيبات معقدة مبنية على آليات العمل في الجسم.',
    'chat.know4': 'مطوَّرة انطلاقاً من الالتزام بالنزاهة والإنصاف والشفافية.',
    'chat.know5': 'تتميز بالثبات وبمدة صلاحية طويلة.',
    'chat.noneTitle': 'لم نجد نتائج لبحثكم',
    'chat.noneSub': 'يمكنكم تجربة كلمات بحث أخرى أو الاستعانة بنا للعثور على ما تبحثون عنه.',
    'chat.noneChat': 'لديكم سؤال؟ نحن هنا من أجلكم.',
    'chat.noneWa': 'تحدثوا معنا عبر واتساب',
    'chat.attach': 'إرفاق ملف',
    'chat.fileRemove': 'إزالة الملف',
    'chat.fileBig': 'الملف كبير جداً. يمكن إرفاق ملف حتى 3MB.',
    'chat.fileType': 'يمكن إرفاق صورة أو ملف PDF أو ملف نصي.',
    'chat.fileAsk': 'ماذا يحتوي الملف المرفق؟',
    'chat.fileTag': 'ملف مرفق',
    'chat.mic': 'سؤال صوتي',
    'chat.micStop': 'إيقاف التسجيل',
    'chat.listening': 'جارٍ الاستماع… تحدثوا الآن',
    'chat.micNo': 'هذا المتصفح لا يدعم الإدخال الصوتي. يمكنكم كتابة السؤال.',
    'chat.micDenied': 'لم يتم منح الوصول إلى الميكروفون.',
    'chat.aiNote': 'تُدار هذه المحادثة بواسطة الذكاء الاصطناعي. المعلومات المعروضة عامة ولا تشكّل استشارة طبية أو بديلاً عن استشارة مختص.',
    'chat.untitled': 'محادثة',
  },
  ru: {
    'chat.open': 'Напишите нам', 'chat.title': 'Чем мы можем помочь вам сегодня?', 'chat.lang': 'Язык', 'chat.close': 'Закрыть',
    'chat.inputLabel': 'Введите вопрос', 'chat.placeholder': 'Напишите вопрос…', 'chat.send': 'Отправить',
    'chat.toProduct': 'Страница продукта', 'chat.expand': 'Увеличить окно', 'chat.shrink': 'Уменьшить окно',
    'chat.steps': 'Читаю вопрос|Ищу в информации о продуктах|Проверяю источники|Готовлю ответ|Проверяю ещё раз перед отправкой', 'chat.working': 'Готовлю ответ',
    'chat.productHi': 'Здравствуйте! Вы пришли со страницы продукта **{name}**. Что вы хотели бы узнать о нём — состав, способ применения, кашрут или где его купить? А если у вас другой вопрос, задайте его здесь.',
    'chat.productCtx': 'Я на странице продукта {name} ({url}). Мои следующие вопросы касаются этого продукта, если я не укажу иное.',
    'chat.productPlaceholder': 'Вопрос о {name}…',
    'chat.error': 'Что-то пошло не так. Попробуйте ещё раз чуть позже.', 'chat.unavailable': 'Чат сейчас недоступен.', 'chat.rateLimited': 'Слишком много вопросов за короткое время. Попробуйте снова через несколько минут.',
    'chat.menu': 'Меню бесед',
    'chat.menuClose': 'Закрыть меню',
    'chat.new': 'Новая беседа',
    'chat.mine': 'Мои беседы',
    'chat.mineEmpty': 'Сохранённых бесед пока нет.',
    'chat.know': 'Полезно знать о наших продуктах',
    'chat.know1': 'Пищевые добавки, которые работают!',
    'chat.know2': 'Основаны на исследованиях и инновационных технологиях.',
    'chat.know3': 'Сочетают сложные формулы, основанные на механизмах действия в организме.',
    'chat.know4': 'Разработаны с приверженностью честности, справедливости и прозрачности.',
    'chat.know5': 'Отличаются стабильностью и долгим сроком хранения.',
    'chat.noneTitle': 'По вашему запросу ничего не найдено',
    'chat.noneSub': 'Попробуйте другие слова для поиска или обратитесь к нам, и мы поможем найти то, что вы искали.',
    'chat.noneChat': 'Есть вопрос? Мы здесь для вас.',
    'chat.noneWa': 'Напишите нам в WhatsApp',
    'chat.attach': 'Прикрепить файл',
    'chat.fileRemove': 'Удалить файл',
    'chat.fileBig': 'Файл слишком большой. Можно прикрепить файл до 3MB.',
    'chat.fileType': 'Можно прикрепить изображение, PDF или текстовый файл.',
    'chat.fileAsk': 'Что написано в прикреплённом файле?',
    'chat.fileTag': 'Прикреплённый файл',
    'chat.mic': 'Задать вопрос голосом',
    'chat.micStop': 'Остановить запись',
    'chat.listening': 'Слушаю… говорите',
    'chat.micNo': 'Этот браузер не поддерживает голосовой ввод. Вы можете напечатать вопрос.',
    'chat.micDenied': 'Доступ к микрофону не предоставлен.',
    'chat.aiNote': 'Беседу ведёт искусственный интеллект. Представленная информация носит общий характер и не является медицинской консультацией или заменой консультации специалиста.',
    'chat.untitled': 'Беседа',
  },
  fr: {
    'chat.open': 'Parlez-nous', 'chat.title': 'Comment pouvons-nous vous aider aujourd’hui ?', 'chat.lang': 'Langue', 'chat.close': 'Fermer',
    'chat.inputLabel': 'Saisissez une question', 'chat.placeholder': 'Écrivez une question…', 'chat.send': 'Envoyer',
    'chat.toProduct': 'Voir le produit', 'chat.expand': 'Agrandir la fenêtre', 'chat.shrink': 'Réduire la fenêtre',
    'chat.steps': 'Lecture de votre question|Recherche dans les informations produits|Vérification des sources|Préparation de la réponse|Dernière vérification avant l’envoi', 'chat.working': 'Préparation de la réponse',
    'chat.productHi': 'Bonjour ! Vous venez de la page du produit **{name}**. Que souhaitez-vous savoir de plus — les ingrédients, le mode d’emploi, la cacherout ou où l’acheter ? Et si vous avez une autre question, posez-la ici.',
    'chat.productCtx': 'Je suis sur la page du produit {name} ({url}). Mes prochaines questions concernent ce produit, sauf indication contraire.',
    'chat.productPlaceholder': 'Une question sur {name}…',
    'chat.error': 'Une erreur est survenue. Réessayez dans un instant.', 'chat.unavailable': "Le chat n'est pas disponible pour le moment.", 'chat.rateLimited': 'Trop de questions en peu de temps. Réessayez dans quelques minutes.',
    'chat.menu': 'Menu des conversations',
    'chat.menuClose': 'Fermer le menu',
    'chat.new': 'Nouvelle conversation',
    'chat.mine': 'Mes conversations',
    'chat.mineEmpty': 'Aucune conversation enregistrée pour le moment.',
    'chat.know': 'Bon à savoir sur nos produits',
    'chat.know1': 'Des compléments alimentaires qui fonctionnent !',
    'chat.know2': 'Fondés sur la recherche et des technologies innovantes.',
    'chat.know3': 'Associent des formules complexes fondées sur les mécanismes d’action du corps.',
    'chat.know4': 'Développés dans un engagement d’intégrité, d’équité et de transparence.',
    'chat.know5': 'Se distinguent par leur stabilité et une longue durée de conservation.',
    'chat.noneTitle': 'Nous n’avons trouvé aucun résultat pour votre recherche',
    'chat.noneSub': 'Vous pouvez essayer d’autres mots de recherche ou nous demander de l’aide pour trouver ce que vous cherchez.',
    'chat.noneChat': 'Une question ? Nous sommes là pour vous.',
    'chat.noneWa': 'Parlez-nous sur WhatsApp',
    'chat.attach': 'Joindre un fichier',
    'chat.fileRemove': 'Retirer le fichier',
    'chat.fileBig': 'Le fichier est trop volumineux. Fichiers jusqu’à 3MB.',
    'chat.fileType': 'Vous pouvez joindre une image, un PDF ou un fichier texte.',
    'chat.fileAsk': 'Que contient le fichier joint ?',
    'chat.fileTag': 'Fichier joint',
    'chat.mic': 'Poser une question à voix haute',
    'chat.micStop': 'Arrêter l’enregistrement',
    'chat.listening': 'À l’écoute… parlez maintenant',
    'chat.micNo': 'Ce navigateur ne prend pas en charge la saisie vocale. Vous pouvez taper votre question.',
    'chat.micDenied': 'L’accès au micro n’a pas été accordé.',
    'chat.aiNote': 'Cette conversation est menée par une intelligence artificielle. Les informations présentées sont générales et ne constituent pas un avis médical ni un substitut à la consultation d’un professionnel.',
    'chat.untitled': 'Conversation',
  },
}
/** All strings of a chat language (for the chat's client-side script). */
export const chatDict = (lang: ChatLang) => (lang === 'he' || lang === 'en' ? dict(lang) : { ...he, ...CHAT_EXTRA[lang] })
