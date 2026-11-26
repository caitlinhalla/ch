const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"]
const display = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })

/**
 * Posts mix "June 27, 2025" and "2025-05-13". Returns a machine-readable
 * ISO date for <time dateTime> and one consistent display format. Parsed by
 * hand because Date's parsing of "June 27, 2025" differs between browsers.
 */
export function formatPostDate(raw: string): { iso: string; label: string } {
  let y: number, m: number, d: number
  const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  const long = raw.match(/^([A-Za-z]+) (\d{1,2}), (\d{4})$/)
  if (iso) [y, m, d] = [Number(iso[1]), Number(iso[2]) - 1, Number(iso[3])]
  else if (long && MONTHS.includes(long[1].toLowerCase())) [y, m, d] = [Number(long[3]), MONTHS.indexOf(long[1].toLowerCase()), Number(long[2])]
  else return { iso: raw, label: raw }
  const date = new Date(Date.UTC(y, m, d))
  return { iso: date.toISOString().slice(0, 10), label: display.format(date) }
}
