// English text for the series and need pages (translation of series.ts, needs.ts, summaries.ts,
// and the product names). Keyed like the Hebrew sources. Brand names keep their Latin spelling
// (taken from the product slugs / keywords); a product without an entry falls back to Hebrew.
import type { Lang } from '../i18n'

export const SERIES_INTRO_EN: Record<string, string[]> = {
  'vitamins-minerals': ['Essential ingredients for optimal body function. The series offers vitamins and minerals in carefully selected forms and innovative technologies, including a unique liposomal technology, with exclusive raw materials and with absorption, bioavailability and convenient everyday use in mind.'],
  plants: ['Botanical knowledge meets innovation in research and development. The series features unique formulas based on plant-derived ingredients and exclusive raw materials, carefully selected, with a precise composition and uncompromising quality.'],
  probiotics: ['The probiotic series is built on researched strains, some of them exclusive, and on unique, carefully designed combinations. Each formula was developed from scientific knowledge and an innovative approach, with thought given to strain stability, composition and suitability for everyday use.'],
  professional: ['Focused solutions. Advanced formulas. The series combines unique active ingredients and exclusive raw materials in innovative, complex formulas, developed on the basis of well-established physiological mechanisms of action and in cooperation with professionals, to address defined needs in a focused way.'],
}
export const SERIES_INTRO_PLACEHOLDER_EN = 'Short description of the series'
export const PRODUCT_TITLE_PLACEHOLDER_EN = 'Product name'

const CAT5 = 'At Category 5 we offer a range of dietary supplements that combine'
export const NEED_INTRO_EN: Record<string, string[]> = {
  'healthy-winter': [`Winter brings cold days and long stretches of time indoors. This is exactly when it is important to keep to a balanced diet. ${CAT5} vitamins, minerals and high-quality plant ingredients in advanced formulas, to complement nutritional needs during the winter months.`],
  women: [`Being a woman also means coping with a body that changes throughout life, alongside the demands of everyday routine. Every stage of life has its own nutritional needs, and they deserve the right attention. ${CAT5} high-quality ingredients and advanced formulas, to complement women’s nutritional needs at every stage of life.`],
  men: [`The male body also changes over the years, especially after the age of 40. An active routine, a balanced diet and staying physically fit become more important at every stage of life. ${CAT5} high-quality ingredients and advanced formulas, to complement men’s nutritional needs.`],
  sport: [`Movement is an integral part of a healthy lifestyle, whether you play sports regularly or simply like to stay active. Physical activity puts different demands on the body, from strain on muscles and joints to the need to recover after exertion. ${CAT5} high-quality ingredients and advanced formulas, to support the body’s nutritional needs and an active lifestyle at any age.`],
  kids: [`Childhood is a period of rapid growth and development, in which nutrition plays a central role. Ideally, a varied and balanced diet provides children with everything they need, but between picky eating and a busy daily routine, that is not always simple. ${CAT5} high-quality ingredients and advanced formulas, to complement nutritional needs at the different stages of childhood.`],
  seniors: [`The golden years bring new opportunities to enjoy life, alongside natural changes in the body that call for special attention. A balanced diet and an active lifestyle become an important part of staying independent, vital and enjoying a good quality of life. ${CAT5} high-quality ingredients and advanced formulas, to support changing nutritional needs and a healthy, active lifestyle.`],
}
export const NEED_INTRO_PLACEHOLDER_EN = 'Short description of the need'

export const PRODUCT_TITLES_EN: Record<string, string> = {
  'curcumin-complex': 'Giallocur Curcumin Complex', revival: 'Revival 20+', calcidex: 'Calcidex',
  'lipozamin-nac': 'Lipozamin NAC', 'lipozamin-alpha-lipoic-acid': 'Lipozamin Alpha Lipoic Acid',
  'liposomal-multivitamin': 'Liposomal Multivitamin', 'liposomal-vitamin-b-complex': 'Liposomal Vitamin B Complex',
  natto: 'Natto', fibrogen: 'Fibrogen', 'quick-daily-biotics': 'Quick Daily Biotics', 'bio-vera': 'Bio-Vera',
  'geniflora-c15': 'Geniflora C15', 'umanaflora-53': 'Umanaflora 53', 'nemadrin-l6': 'Nemadrin L6',
  'protesterol-40': 'Protesterol 40+', 'lpldl-probiotic': 'LPLDL Probiotic', 'cellinol-junior': 'Cellinol Junior',
  'cellinol-liposomal-vitamin-c': 'Cellinol Mega Liposomal Vitamin C', 'quick-c': 'Quick C',
  'lipozamin-glutathione': 'Lipozamin Glutathione', 'lipozamin-nicotinamide': 'Lipozamin Nicotinamide',
  'lipozamin-b12-spectrum': 'Lipozamin Spectrum B12', 'lipozamin-calcium': 'Lipozamin Calcium',
  'lipozamin-fe': 'Lipozamin Fe Liposomal Iron', 'lipozamin-mg-taurate': 'Lipozamin Mg Taurate',
  'lipozamin-mg-spectrum': 'Lipozamin Mg Spectrum', 'lipozamin-mg-complex': 'Lipozamin Mg Liposomal Magnesium',
  'lipozamin-q10-spectrum': 'Lipozamin Q10 Spectrum', 'lipozamin-se': 'Lipozamin Se', 'lipozamin-zn': 'Lipozamin Zn',
  'quick-fe': 'Quick Fe', amorfolic: 'Amorfolic', nootropinol: 'Nootropinol', 'cogni-bright': 'Cogni Bright',
  'cogni-mg': 'Cogni Mg', 'cogni-zzz': 'Cogni zZZ', 'relacton-alpha': 'Relacton Alpha',
  alyvium: 'Alyvium – for Balance and Protection', 'umanaflora-daily': 'Umanaflora Daily',
  'umanaflora-de111': 'Umanaflora DE111', winterguard: 'WinterGuard', lactoferr: 'Lactoferr',
  'kalnozim-digestive-enzymes': 'Kalnozim Digestive Enzyme Complex', kalnozin: 'Kalnozin',
}

export const PRODUCT_SUMMARIES_EN: Record<string, string> = {
  'lipozamin-nac': 'Liposomal N-acetylcysteine (NAC) in nano-sized particles',
  'lipozamin-alpha-lipoic-acid': 'Liposomal alpha lipoic acid, with L-glutathione and delphinidin',
  'lipozamin-glutathione': 'Liposomal reduced L-glutathione in nano-sized particles',
  'lipozamin-nicotinamide': 'Vitamin B3 as liposomal nicotinamide riboside',
  'lipozamin-b12-spectrum': '3 forms of vitamin B12, with methylfolate',
  'lipozamin-calcium': 'Liposomal calcium carbonate, with plant-based vitamin D3 and delphinidin',
  'lipozamin-fe': '27 mg of liposomal iron bisglycinate',
  'lipozamin-mg-taurate': 'Liposomal magnesium taurate chelate',
  'lipozamin-mg-spectrum': '3 types of liposomal magnesium chelate: bisglycinate, malate and taurate',
  'lipozamin-mg-complex': 'Liposomal magnesium citrate and magnesium oxide',
  'lipozamin-q10-spectrum': 'Liposomal coenzyme Q10 in two forms, with L-glutathione',
  'lipozamin-se': '100 mcg of selenium as liposomal L-selenomethionine',
  'lipozamin-zn': 'Liposomal zinc picolinate, with NAC, copper and selenium',
  'liposomal-multivitamin': '17 liposomal vitamins and minerals',
  'liposomal-vitamin-b-complex': '8 liposomal B vitamins in coenzyme form',
  'quick-fe': 'Raspberry-flavoured powder: liposomal iron with vitamin C, dissolves in the mouth',
  'cellinol-liposomal-vitamin-c': '500 mg of liposomal vitamin C, with zinc and bioflavonoids',
  'cellinol-junior': 'Liposomal vitamin C, with black elderberry',
  'quick-c': 'Grape-flavoured powder: 500 mg of liposomal vitamin C, dissolves in the mouth',
  amorfolic: 'Folate in its active form, methylfolate',
  'kalnozim-digestive-enzymes': 'Digestive enzyme complex, with culinary herbs and probiotics',
  kalnozin: 'Full-spectrum ginger root extract: gingerols, shogaols and ginger oil',
  'curcumin-complex': 'Curcumin, turmerones and curcuminoids, with saffron',
  natto: 'Fermented soybeans with probiotics, a natural source of the enzyme nattokinase',
  lactoferr: 'Lactoferrin (PROFERRIN®) – an iron-binding protein',
  'bio-vera': 'Postbiotics and probiotics, combined with organic aloe vera gel',
  'geniflora-c15': 'Researched probiotic strains, with D-mannose',
  'umanaflora-53': '53 probiotic strains with a prebiotic base, delayed release',
  'lpldl-probiotic': 'Probiotics from researched strains, delayed release',
  'umanaflora-de111': '3 probiotic strains and postbiotics, 14 billion bacteria, with green bananas',
  'umanaflora-daily': '56 probiotic and postbiotic strains, 20 billion bacteria',
  'quick-daily-biotics': 'Strawberries-and-cream flavoured powder: probiotics from researched strains, dissolves in the mouth',
  nootropinol: 'Magnesium acetyl taurinate, combined with NEUMENTIX™, liposomal beta-caryophyllene and methylfolate',
  'cogni-bright': 'Liposomal lutein and zeaxanthin, combined with plant extracts, carotenoids, vitamins and minerals',
  'cogni-mg': 'Magnesium taurate, combined with Cognitaven – green oat extract',
  'cogni-zzz': 'Liposomal magnesium and ashwagandha, combined with lemon verbena extract (RelaxPLX)',
  'relacton-alpha': 'Patented milk protein (LACTIUM®), with SAMe, magnesium and GABA',
  winterguard: 'Liposomal quercetin, combined with olive leaf extracts and plant polyphenols',
  alyvium: 'Polyphenols and flavonoids from the fruit and leaves of the olive tree, with vitamins',
  fibrogen: 'Rare ginsenosides from red ginseng, liposomal magnesium malate and PEA',
  'nemadrin-l6': '12 active ingredients, including NEM, Celadrin and beta-caryophyllene',
  'protesterol-40': 'PROSMAN – phytosterols from European plum extract, combined with plant extracts and amino acids',
  revival: 'SAMe and magnesium acetyl taurinate (MATA™), with plant extracts and liposomal ingredients',
  calcidex: 'Calcium glycerophosphate and aloe vera gel powder',
}

export const productTitle = (slug: string, he: string, lang: Lang) => (lang === 'en' ? PRODUCT_TITLES_EN[slug] ?? he : he)
export const productSummary = (slug: string, he: string | undefined, lang: Lang) => (lang === 'en' ? PRODUCT_SUMMARIES_EN[slug] ?? he : he)
