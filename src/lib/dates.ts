import type { Lang, YearMonth } from '../data/types';

const MONTHS: Record<Lang, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
};

const PRESENT: Record<Lang, string> = { en: 'Present', id: 'Sekarang' };

/** An end date: a [year, month], or 'present' for something still going on. */
export type EndDate = YearMonth | 'present';

/** [2025, 10] → 202510, [2025] → 202500, 'present' → after everything — for sorting. */
export const sortKey = (date: EndDate) => (date === 'present' ? Number.MAX_SAFE_INTEGER : date[0] * 100 + (date[1] ?? 0));

const one = ([year, month]: YearMonth, lang: Lang) => (month ? `${MONTHS[lang][month - 1]} ${year}` : String(year));

/**
 * [2026, 12]                 → "Dec 2026"
 * [2026, 9]  – [2026, 10]    → "Sep – Oct 2026"
 * [2025, 10] – [2026, 9]     → "Oct 2025 – Sep 2026"
 * [2022]     – [2026]        → "2022 – 2026"
 * [2026, 9]  – 'present'     → "Sep 2026 – Present" (ID: "Sep 2026 – Sekarang")
 */
export function formatRange(start: YearMonth, end: EndDate | undefined, lang: Lang): string {
  if (end === 'present') return `${one(start, lang)} – ${PRESENT[lang]}`;
  if (!end || sortKey(end) === sortKey(start)) return one(start, lang);
  const [sy, sm] = start;
  const [ey, em] = end;
  if (sy === ey && sm && em) return `${MONTHS[lang][sm - 1]} – ${one(end, lang)}`;
  if (sy === ey && !sm && !em) return String(sy);
  return `${one(start, lang)} – ${one(end, lang)}`;
}

/** Newest first: by end (or start; ongoing items first), then by start. */
export const newestFirst = <T extends { start: YearMonth; end?: EndDate }>(a: T, b: T) =>
  sortKey(b.end ?? b.start) - sortKey(a.end ?? a.start) || sortKey(b.start) - sortKey(a.start);
