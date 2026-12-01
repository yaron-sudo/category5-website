// The time filter shared by every admin screen: today, yesterday, or the last 7 / 30 / 90 days
// (whole Israeli calendar days, ending today). `offset` moves the window back from today, which is
// what makes "yesterday" a one-day range that ends one day ago. The comparison period of a range is
// the equally long window right before it (for "yesterday": the day before yesterday).
export type RangeKey = 'today' | 'yesterday' | '7' | '30' | '90'
export interface Range {
  key: RangeKey
  days: number
  offset: number
  label: string      // button text
  long: string       // "… new subscribers <long>"
  prev: string       // name of the comparison period, for tooltips and legends
}

export const RANGES: Range[] = [
  { key: 'today', days: 1, offset: 0, label: 'היום', long: 'היום', prev: 'אתמול' },
  { key: 'yesterday', days: 1, offset: 1, label: 'אתמול', long: 'אתמול', prev: 'שלשום' },
  { key: '7', days: 7, offset: 0, label: '7 ימים', long: 'ב-7 הימים האחרונים', prev: '7 הימים שלפניהם' },
  { key: '30', days: 30, offset: 0, label: '30 ימים', long: 'ב-30 הימים האחרונים', prev: '30 הימים שלפניהם' },
  { key: '90', days: 90, offset: 0, label: '90 ימים', long: 'ב-90 הימים האחרונים', prev: '90 הימים שלפניהם' },
]

/** `?d=` value → range. "1" (the old link format) means today; anything unknown means today. */
export const parseRange = (v: string | null): Range => RANGES.find((r) => r.key === (v === '1' ? 'today' : v)) ?? RANGES[0]

export const TODAY_SQL = `(now() AT TIME ZONE 'Asia/Jerusalem')::date`
/** SQL condition: the day column lies inside the range. The numbers come from the fixed table above, never from the request. */
export const win = (r: Range, col = 'day') => `${col} BETWEEN ${TODAY_SQL} - ${r.offset + r.days - 1} AND ${TODAY_SQL} - ${r.offset}`
/** SQL condition: the day column lies inside the comparison period. */
export const prevWin = (r: Range, col = 'day') => `${col} BETWEEN ${TODAY_SQL} - ${r.offset + 2 * r.days - 1} AND ${TODAY_SQL} - ${r.offset + r.days}`
