// "מה הצורך" pages (BRIEF §7) — fill in here. Keyed by need slug (../data.ts).
// intro:    the opening paragraph (client texts, "טקסטים לעמודי תחומים סבב 1", 16.11.2026).
// image:    the banner visual (a clean crop, to be supplied); grey "באנר" until then.
// products: slugs of the products that belong to the need (client's table "needs-products.xlsx",
//           17.11.2026), in display order (client's lead products first, 01.12.2026). While empty, the grid shows grey placeholder cards.
export interface NeedContent { intro?: string[]; image?: string; products: string[] }

export const NEED_CONTENT: Record<string, NeedContent> = {
  'healthy-winter': {
    intro: ['החורף מביא איתו ימים קרים ושהייה ממושכת בחללים סגורים. דווקא בתקופה הזו חשוב להקפיד על תזונה מאוזנת. ב-Category 5 אנו מציעים מגוון תוספי תזונה המשלבים ויטמינים, מינרלים ורכיבים צמחיים איכותיים בפורמולות מתקדמות, להשלמת צרכים תזונתיים במהלך חודשי החורף.'],
    products: [
      'winterguard',
      'cellinol-liposomal-vitamin-c',
      'lipozamin-zn',
      'lipozamin-nac',
      'lipozamin-se',
      'cellinol-junior',
      'quick-c',
      'lactoferr',
      'bio-vera',
      'umanaflora-53',
      'umanaflora-daily',
      'umanaflora-de111',
      'quick-daily-biotics',
    ],
  },
  women: {
    intro: ['להיות אישה זה גם להתמודד עם גוף שמשתנה לאורך החיים, לצד העומס של שגרת היום-יום. לכל שלב בחיים יש צרכים תזונתיים משלו, וחשוב להעניק להם את תשומת הלב המתאימה. ב-Category 5 אנו מציעים מגוון תוספי תזונה המשלבים רכיבים איכותיים ופורמולות מתקדמות, להשלמת הצרכים התזונתיים של האישה בכל שלב בחיים.'],
    products: [
      'revival',
      'geniflora-c15',
      'lipozamin-nicotinamide',
      'lipozamin-calcium',
      'lipozamin-fe',
      'lipozamin-mg-taurate',
      'lipozamin-mg-spectrum',
      'lipozamin-mg-complex',
      'lipozamin-q10-spectrum',
      'lipozamin-zn',
      'liposomal-multivitamin',
      'quick-fe',
      'amorfolic',
      'lactoferr',
    ],
  },
  men: {
    intro: ['גם הגוף הגברי עובר שינויים לאורך השנים, במיוחד אחרי גיל 40. שגרה פעילה, תזונה מאוזנת ושמירה על הכושר הגופני הופכות לחשובות יותר בכל שלב בחיים. ב-Category 5 אנו מציעים מגוון תוספי תזונה המשלבים רכיבים איכותיים ופורמולות מתקדמות, להשלמת הצרכים התזונתיים של הגבר.'],
    products: [
      'protesterol-40',
      'lipozamin-nac',
      'lipozamin-mg-taurate',
      'lipozamin-mg-spectrum',
      'lipozamin-mg-complex',
      'lipozamin-q10-spectrum',
      'lipozamin-se',
      'lipozamin-zn',
      'liposomal-multivitamin',
      'amorfolic',
    ],
  },
  sport: {
    intro: ['תנועה היא חלק בלתי נפרד מאורח חיים בריא, בין אם אתם עוסקים בספורט באופן קבוע ובין אם אתם פשוט אוהבים להישאר פעילים. פעילות גופנית מציבה בפני הגוף אתגרים שונים, החל מעומס על השרירים והמפרקים ועד לצורך בהתאוששות לאחר מאמץ. ב-Category 5 אנו מציעים מגוון תוספי תזונה המשלבים רכיבים איכותיים ופורמולות מתקדמות, לתמיכה בצרכים התזונתיים של הגוף ולשמירה על אורח חיים פעיל בכל גיל.'],
    products: [
      'nemadrin-l6',
      'fibrogen',
      'lipozamin-mg-spectrum',
      'lipozamin-mg-complex',
      'lipozamin-calcium',
      'lipozamin-alpha-lipoic-acid',
      'lipozamin-q10-spectrum',
      'curcumin-complex',
    ],
  },
  kids: {
    intro: ['שנות הילדות הן תקופה של גדילה והתפתחות מואצת, שבה לתזונה תפקיד מרכזי בגדילה ובהתפתחות. באופן אידיאלי, תזונה מגוונת ומאוזנת מספקת לילדים את כל הרכיבים הדרושים להם, אבל בין בררנות באוכל לשגרת החיים העמוסה, זה לא תמיד פשוט. ב-Category 5 אנו מציעים מגוון תוספי תזונה המשלבים רכיבים איכותיים ופורמולות מתקדמות, להשלמת הצרכים התזונתיים בשלבי הילדות השונים.'],
    products: [
      'quick-c',
      'cellinol-junior',
      'quick-daily-biotics',
      'quick-fe',
    ],
  },
  seniors: {
    intro: ['הגיל השלישי מביא איתו הזדמנויות חדשות ליהנות מהחיים, לצד שינויים טבעיים בגוף שמצריכים תשומת לב מיוחדת. תזונה מאוזנת ואורח חיים פעיל הופכים לחלק חשוב מהשמירה על עצמאות, חיוניות ואיכות חיים. ב-Category 5 אנו מציעים מגוון תוספי תזונה המשלבים רכיבים איכותיים ופורמולות מתקדמות, לתמיכה בצרכים התזונתיים המשתנים ולשמירה על אורח חיים פעיל ובריא.'],
    products: [
      'lipozamin-calcium',
      'cogni-mg',
      'lipozamin-nicotinamide',
      'lipozamin-b12-spectrum',
      'lipozamin-fe',
      'lipozamin-mg-complex',
      'lipozamin-q10-spectrum',
      'liposomal-multivitamin',
      'amorfolic',
      'curcumin-complex',
      'cogni-bright',
      'nemadrin-l6',
      'calcidex',
    ],
  },
}
export const NEED_INTRO_PLACEHOLDER = 'פירוט קצר על התחום'
