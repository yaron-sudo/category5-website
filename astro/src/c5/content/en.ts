// English text for the series and need pages (translation of series.ts, needs.ts, summaries.ts,
// and the product names). Keyed like the Hebrew sources. Brand names keep their Latin spelling
// (taken from the product slugs / keywords); a product without an entry falls back to Hebrew.
import type { Lang } from '../i18n'
import { PRODUCT_TITLES_AR, PRODUCT_SUMMARIES_AR, PRODUCT_OVERLAY_AR } from './ar'
import { PRODUCT_TITLES_RU, PRODUCT_SUMMARIES_RU, PRODUCT_OVERLAY_RU } from './ru'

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
  'curcumin-complex': 'Giallocor Curcumin Complex', revival: 'Revival 20+', calcidex: 'Calcidex',
  'lipozamin-nac': 'Lipozamin NAC', 'lipozamin-alpha-lipoic-acid': 'Lipozamin Alpha Lipoic Acid',
  'liposomal-multivitamin': 'Liposomal Multivitamin', 'liposomal-vitamin-b-complex': 'Liposomal Vitamin B Complex',
  natto: 'Natto', fibrogen: 'Fibrogen', 'quick-daily-biotics': 'Quick Daily Biotics', 'bio-vera': 'Bio-Vera',
  'geniflora-c15': 'Geniflora C15', 'umanaflora-53': 'Umanaflora 53', 'nemadrin-l6': 'Nemadrin L6',
  'protesterol-40': 'Protesterol 40+', 'lpldl-probiotic': 'LPLDL Probiotic', 'cellinol-junior': 'Cellinol Junior 60 Tablets',
  'cellinol-liposomal-vitamin-c': 'Cellinol Mega Liposomal Vitamin C', 'quick-c': 'Quick C',
  'lipozamin-glutathione': 'Lipozamin Glutathione', 'lipozamin-nicotinamide': 'Lipozamin Nicotinamide',
  'lipozamin-b12-spectrum': 'Lipozamin Spectrum B12', 'lipozamin-calcium': 'Lipozamin Calcium',
  'lipozamin-fe': 'Lipozamin Fe Liposomal Iron', 'lipozamin-mg-taurate': 'Lipozamin Mg Taurate', 'lipozamin-magnesium-malate': 'Liposomal Magnesium Malate', 'magnesium-bisglycinate-liposomal': 'Liposomal Magnesium Bisglycinate', 'lipozamin-creatine-complex': 'Liposomal Creatine',
  'lipozamin-mg-spectrum': 'Lipozamin Mg Spectrum', 'lipozamin-mg-complex': 'Lipozamin Mg Liposomal Magnesium',
  'lipozamin-q10-spectrum': 'Lipozamin Q10 Spectrum', 'lipozamin-se': 'Lipozamin Se', 'lipozamin-zn': 'Lipozamin Zn',
  'quick-fe': 'Quick Fe', amorfolic: 'Amorfolic', nootropinol: 'Nootropinol', 'cogni-bright': 'Cogni Bright',
  'cogni-mg': 'Cogni Mg', 'cogni-zzz': 'Cogni zZZ', 'relacton-alpha': 'Relacton Alpha',
  alyvium: 'Alyvium – for Balance and Protection', 'umanaflora-daily': 'Umanaflora Daily',
  'umanaflora-de111': 'Umanaflora DE111', winterguard: 'WinterGuard', lactoferr: 'Lactoferr',
  'kalnozim-digestive-enzymes': 'Kalnozym Digestive Enzyme Complex', kalnozin: 'Kalnozyn',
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
  'lipozamin-creatine-complex': 'Liposomal creatine monohydrate in nano-sized particles',
  'magnesium-bisglycinate-liposomal': '820 mg of liposomal magnesium bisglycinate in nano-sized particles',
  'lipozamin-magnesium-malate': '550 mg of liposomal magnesium malate in nano-sized particles',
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

export const productTitle = (slug: string, he: string, lang: Lang) => (lang === 'he' ? he : (lang === 'ar' ? PRODUCT_TITLES_AR[slug] : lang === 'ru' ? PRODUCT_TITLES_RU[slug] : undefined) || PRODUCT_TITLES_EN[slug] || he)
export const productSummary = (slug: string, he: string | undefined, lang: Lang) => (lang === 'he' ? he : (lang === 'ar' ? PRODUCT_SUMMARIES_AR[slug] : lang === 'ru' ? PRODUCT_SUMMARIES_RU[slug] : undefined) || PRODUCT_SUMMARIES_EN[slug] || he)

/** English glossary (same ids as GLOSSARY in data.ts). `match` = the words that link to the term in English text. */
export const GLOSSARY_EN: Array<{ id: string; term: string; text: string; match: string[] }> = [
  { id: 'liposome', term: 'Liposome', text: 'A tiny bubble made of a double layer of phospholipids – the same substances cell membranes are built from. In dietary supplements, liposomes are used to enclose the active ingredient, protect it in the digestive system and help its absorption.', match: ['liposomes', 'liposomal', 'liposome'] },
  { id: 'bioavailability', term: 'Bioavailability', text: 'The share of an active ingredient that is absorbed and reaches the bloodstream, and is therefore available for the body to use. It is affected by the chemical form of the ingredient, by the formulation and by individual factors.', match: ['bioavailability'] },
  { id: 'active-ingredient', term: 'Active ingredient', text: 'The component of a product that is responsible for its intended effect – as opposed to supporting ingredients such as fillers or the capsule shell.', match: ['active ingredients', 'active ingredient'] },
  { id: 'clinically-tested', term: 'Clinically tested raw material', text: 'A raw material, usually a branded one, that has been examined in human clinical studies at a defined dose and in a defined form.', match: ['clinically tested raw materials', 'clinically tested raw material'] },
  { id: 'bisglycinate', term: 'Bisglycinate', text: 'A form of a mineral (for example magnesium or iron) bound to two molecules of the amino acid glycine. This form is considered gentle on the digestive system and well absorbed.', match: ['bisglycinate'] },
  { id: 'citrate', term: 'Citrate', text: 'A salt of a mineral with citric acid. A water-soluble form, common in magnesium, calcium and potassium supplements.', match: ['citrate'] },
  { id: 'taurate', term: 'Taurate', text: 'A form of a mineral bound to the amino acid taurine, for example magnesium taurate. Acetyl taurinate is a related form in which the taurine has been acetylated.', match: ['taurate'] },
  { id: 'nanoparticles', term: 'Nanoparticles', text: 'Particles ranging from a few nanometres to several hundred nanometres in size. Reducing particle size increases its surface area and may affect solubility and absorption.', match: ['nanoparticles', 'nano-sized particles', 'nano particles'] },
  { id: 'electron-microscope', term: 'Electron microscope', text: 'A microscope that uses a beam of electrons instead of light and can magnify up to millions of times. It is used, among other things, to verify the size and structure of particles and liposomes.', match: ['electron microscope'] },
  { id: 'antioxidants', term: 'Antioxidants', text: 'Substances that help neutralize free radicals – unstable molecules formed in natural processes in the body and through exposure to environmental factors. Examples: vitamin C, vitamin E and polyphenols.', match: ['antioxidants'] },
  { id: 'probiotics', term: 'Probiotics', text: 'Live microorganisms – “good bacteria” – that, in sufficient amounts, may benefit health.', match: ['probiotics', 'probiotic'] },
  { id: 'digestive-enzymes', term: 'Digestive enzymes', text: 'Proteins that break food down into small components the body can absorb: amylase for carbohydrates, protease for proteins and lipase for fats.', match: ['digestive enzymes'] },
  { id: 'complex', term: 'Complex', text: 'A formula that combines several active ingredients, or several forms of the same ingredient, in one product.', match: ['complex'] },
  { id: 'gmo-free', term: 'GMO Free', text: 'A product whose ingredients are not genetically modified.', match: ['GMO Free'] },
]

// ---- Product pages (phase 4) -------------------------------------------------------------
import type { Product } from './products'
const OVERLAY_FILES = import.meta.glob('./en/products-*.json', { eager: true, import: 'default' }) as Record<string, Record<string, Partial<Product>>>
export const PRODUCT_OVERLAY_EN: Record<string, Partial<Product>> = Object.assign({}, ...Object.values(OVERLAY_FILES))

/** The product with every translated field replaced; untranslated fields keep their Hebrew (flagged by the leak audit). */
export function localizeProduct(p: Product, lang: Lang): Product {
  if (lang === 'he') return p
  const OV = lang === 'ar' ? PRODUCT_OVERLAY_AR : lang === 'ru' ? PRODUCT_OVERLAY_RU : undefined
  const pool = OV && (OV[p.slug] || (p.source && OV[p.source])) ? OV : PRODUCT_OVERLAY_EN
  const o = pool[p.slug] ?? (p.source ? pool[p.source] : undefined) ?? {}
  const { slug: _s, ...ov } = o as Partial<Product> & { slug?: string }
  return {
    ...p, ...ov,
    title: productTitle(p.slug, p.title, lang),
    fullTitle: (ov as Partial<Product>).fullTitle ?? undefined,
    label: ov.label ? { ...p.label, ...ov.label } : p.label,
  }
}

export const HIGHLIGHT_LABELS_EN: Record<string, string> = {
  vegan: 'Suitable for vegans',
  glutenFree: 'Free of gluten ingredients',
  microscope: 'Tested by electron microscope',
  dairy: 'Contains dairy ingredients',
  egg: 'Contains egg ingredients',
  soy: 'Contains soy ingredients',
  nonGmo: 'Not genetically modified',
  noPreservatives: 'No preservatives',
  sugarFree: 'Contains no sugar',
}
export const KOSHER_EN: Record<string, string> = {
  'כשר פרווה – בד״ץ חתם סופר בני ברק': 'Kosher pareve – Badatz Chatam Sofer, Bnei Brak',
  'כשר פרווה – בד״ץ העדה החרדית ירושלים': 'Kosher pareve – Badatz Eda HaChareidis, Jerusalem',
  'כשר חלבי לאוכלי אבקת חלב נוכרי – רבנות מעלה אדומים': 'Kosher dairy (for those who eat non-Jewish powdered milk) – Ma’ale Adumim Rabbinate',
}

export const PRODUCT_PLACEHOLDERS_EN = {
  intro: 'Short paragraph about the product',
  contains: 'Contains X capsules',
  bullet: 'Text from the existing site',
  details: 'The text currently at the bottom of the product page',
  legal: 'Legal indication',
}
