// BRIEF §1: wherever a glossary term appears in site text it links to /glossary#<id>.
// linkTerms() escapes the text and links the first occurrence of each term.
import { GLOSSARY } from './data'
import { GLOSSARY_EN } from './content/en'
import { GLOSSARY_AR } from './content/ar'
import { GLOSSARY_RU } from './content/ru'
import type { Lang } from './i18n'

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
// Longest terms first, so "חומר גלם שנבדק קלינית" wins over shorter overlaps.
const TERMS = [...GLOSSARY].sort((a, b) => b.term.length - a.term.length)
const HEB = '\\u05D0-\\u05EA'

/** Escaped HTML with glossary terms linked (once per term per call). Pass `used` to share state across calls on one page. */
export function linkTerms(text: string, used: Set<string> = new Set(), lang: Lang = 'he'): string {
  if (lang === 'en') return linkTermsEn(text, used)
  if (lang === 'ar') return linkTermsAr(text, used)
  if (lang === 'ru') return linkTermsRu(text, used)
  let parts: Array<{ t: string; html?: string }> = [{ t: text }]
  for (const g of TERMS) {
    if (used.has(g.id)) continue
    // Whole-word match; Hebrew prefixes (ה/ב/ל/ו/מ/ש/כ) may precede the term.
    const re = new RegExp(`(^|[^${HEB}A-Za-z])([הבלומשכ]{0,2})(${g.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![${HEB}A-Za-z])`, 'i')
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i]
      if (p.html) continue
      const m = re.exec(p.t)
      if (!m) continue
      const start = m.index + m[1].length
      const end = start + m[2].length + m[3].length
      parts.splice(i, 1,
        { t: p.t.slice(0, start) },
        { t: '', html: `<a class="c5-term" href="/glossary#${g.id}">${esc(p.t.slice(start, end))}</a>` },
        { t: p.t.slice(end) })
      used.add(g.id)
      break
    }
  }
  return parts.map((p) => p.html ?? esc(p.t)).join('')
}

// English: whole-word, case-insensitive match of each term's variants (longest first); links go to /en/glossary#id.
const EN_TERMS = GLOSSARY_EN.flatMap((g) => g.match.map((m) => ({ id: g.id, m }))).sort((a, b) => b.m.length - a.m.length)
function linkTermsEn(text: string, used: Set<string>): string {
  let parts: Array<{ t: string; html?: string }> = [{ t: text }]
  for (const g of EN_TERMS) {
    if (used.has(g.id)) continue
    const re = new RegExp(`(^|[^A-Za-z])(${g.m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![A-Za-z])`, 'i')
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i]
      if (p.html) continue
      const m = re.exec(p.t)
      if (!m) continue
      const start = m.index + m[1].length
      const end = start + m[2].length
      parts.splice(i, 1,
        { t: p.t.slice(0, start) },
        { t: '', html: `<a class="c5-term" href="/en/glossary#${g.id}">${esc(p.t.slice(start, end))}</a>` },
        { t: p.t.slice(end) })
      used.add(g.id)
      break
    }
  }
  return parts.map((p) => p.html ?? esc(p.t)).join('')
}

// Arabic: whole-word match of each term's variants (longest first); a conjunction / preposition / "ال" may precede the term
// (و ف ب ل ك + ال), only the term itself is linked. Links go to /ar/glossary#id.
const AR_L = '\\u0600-\\u06FF'
function linkTermsAr(text: string, used: Set<string>): string {
  const terms = GLOSSARY_AR.flatMap((g) => g.match.map((m) => ({ id: g.id, m }))).sort((a, b) => b.m.length - a.m.length)
  let parts: Array<{ t: string; html?: string }> = [{ t: text }]
  for (const g of terms) {
    if (used.has(g.id)) continue
    const re = new RegExp(`(^|[^${AR_L}A-Za-z])((?:[وفبلكس])?(?:ال)?)(${g.m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![${AR_L}A-Za-z])`, 'i')
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i]
      if (p.html) continue
      const m = re.exec(p.t)
      if (!m) continue
      const start = m.index + m[1].length + m[2].length
      const end = start + m[3].length
      parts.splice(i, 1,
        { t: p.t.slice(0, start) },
        { t: '', html: `<a class="c5-term" href="/ar/glossary#${g.id}">${esc(p.t.slice(start, end))}</a>` },
        { t: p.t.slice(end) })
      used.add(g.id)
      break
    }
  }
  return parts.map((p) => p.html ?? esc(p.t)).join('')
}

// Russian: whole-word match of each term's variants (longest first); a variant is a stem or a form, and up to 4 Cyrillic letters
// of inflection may follow it (case endings). Only the matched words are linked. Links go to /ru/glossary#id.
const RU_L = 'А-Яа-яЁё'
function linkTermsRu(text: string, used: Set<string>): string {
  const terms = GLOSSARY_RU.flatMap((g) => g.match.map((m) => ({ id: g.id, m }))).sort((a, b) => b.m.length - a.m.length)
  let parts: Array<{ t: string; html?: string }> = [{ t: text }]
  for (const g of terms) {
    if (used.has(g.id)) continue
    const re = new RegExp(`(^|[^${RU_L}A-Za-z])(${g.m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[${RU_L}]{0,4})(?![${RU_L}A-Za-z])`, 'i')
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i]
      if (p.html) continue
      const m = re.exec(p.t)
      if (!m) continue
      const start = m.index + m[1].length
      const end = start + m[2].length
      parts.splice(i, 1,
        { t: p.t.slice(0, start) },
        { t: '', html: `<a class="c5-term" href="/ru/glossary#${g.id}">${esc(p.t.slice(start, end))}</a>` },
        { t: p.t.slice(end) })
      used.add(g.id)
      break
    }
  }
  return parts.map((p) => p.html ?? esc(p.t)).join('')
}
