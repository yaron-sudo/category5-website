// Pick a text by language. Arabic falls back to the English text while an Arabic entry is missing (the build's leak audit lists those).
import type { Lang } from '../i18n'
const empty = (v: unknown) => v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0)
export const pick = <T>(lang: Lang, he: T, en: T, ar?: T): T => (lang === 'he' ? he : lang === 'ar' ? (empty(ar) ? en : (ar as T)) : en)
