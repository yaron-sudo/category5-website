// Articles (BRIEF §11) — add articles here. Until there are any, /articles shows the
// mockup's placeholder teasers.
// body blocks: { h2: '…' } | { p: '…' } | { image: '/assets/…' } (image without src → grey "אימג׳")
export type ArticleBlock = { h2: string } | { p: string } | { image?: string; alt?: string }
export interface Article {
  slug: string
  title: string
  excerpt: string
  image?: string
  body: ArticleBlock[]
  // ---- review articles (ingredientArticles.ts) ----
  /** Small label over the title, e.g. "סקירת רכיב". */
  tag?: string
  /** Latin / English name shown under the Hebrew title. */
  latin?: string
  /** Reading time in minutes. */
  minutes?: number
  /** Topic tags shown on the list page (filterable). */
  tags?: string[]
  /** Credit line under the image (e.g. a CC BY study figure). */
  imageCredit?: string
  /** Text-first article: no image and no grey placeholder. */
  noImage?: boolean
}

import { INGREDIENT_ARTICLES, INGREDIENT_ARTICLES_EN, INGREDIENT_ARTICLES_AR, INGREDIENT_ARTICLES_RU } from './ingredientArticles'

/** Hand-entered articles (shown first). */
const MANUAL: Article[] = []

export const ARTICLES: Article[] = [...MANUAL, ...INGREDIENT_ARTICLES]

export const ARTICLES_EN: Article[] = [...INGREDIENT_ARTICLES_EN]
export const ARTICLES_AR: Article[] = [...INGREDIENT_ARTICLES_AR]
export const ARTICLES_RU: Article[] = [...INGREDIENT_ARTICLES_RU]
export const articlesFor = (lang: 'he' | 'en' | 'ar' | 'ru'): Article[] => (lang === 'en' ? ARTICLES_EN : lang === 'ar' ? ARTICLES_AR : lang === 'ru' ? ARTICLES_RU : ARTICLES)
