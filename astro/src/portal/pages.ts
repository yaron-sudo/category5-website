// The portal's inner pages, in the order of the main page's buttons (right to left).
import { SERIES } from '@/c5/data'
import { STR as s } from './strings'

const series = (slug: string) => SERIES.find((x) => x.slug === slug)!
export const PORTAL_PAGES = [
  { slug: 'logo', title: s.newLogo, color: '', dark: false },
  { slug: 'icons', title: s.icons, color: '', dark: false },
  // dark: white text on the series colour
  ...(['vitamins-minerals', 'probiotics', 'plants', 'professional'] as const).map((slug) => ({
    slug: slug as string, title: series(slug).name, color: series(slug).color, dark: slug === 'vitamins-minerals' || slug === 'professional',
  })),
]
