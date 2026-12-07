import UI_DICT from './ui-dict.json'
import STRINGS from './strings.json'
// Arabic UI strings.
//  AR_UI      – the keyed dictionary of c5/i18n.ts (same keys as the Hebrew / English ones).
//  AR_STRINGS – page-level texts: the key is the ENGLISH text used in tx(hebrew, english) calls, the value its Arabic.
//  A missing entry falls back to the English text (the leak audit lists them).
export const AR_UI: Record<string, string> = {
  ...(UI_DICT as Record<string, string>),
    'chat.open': 'تحدثوا معنا', 'chat.title': 'كيف يمكننا مساعدتكم اليوم؟', 'chat.lang': 'اللغة', 'chat.close': 'إغلاق',
    'chat.inputLabel': 'اكتبوا سؤالاً', 'chat.placeholder': 'اكتبوا سؤالاً…', 'chat.send': 'إرسال',
    'chat.toProduct': 'إلى صفحة المنتج', 'chat.expand': 'تكبير النافذة', 'chat.shrink': 'تصغير النافذة',
    'chat.steps': 'يقرأ سؤالك|يبحث في معلومات المنتجات|يتحقق من المصادر|يُعدّ الإجابة|يتحقق مرة أخرى قبل الإرسال', 'chat.working': 'يتم إعداد الإجابة',
    'chat.productHi': 'مرحباً! وصلتم من صفحة المنتج **{name}**. ماذا تودون أن تعرفوا عنه أكثر — المكونات، طريقة الاستخدام، الكاشير أو أين يمكن شراؤه؟ وإن كان لديكم سؤال آخر، تفضلوا بطرحه هنا.',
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
}
export const AR_STRINGS: Record<string, string> = STRINGS
