/** "Ağu 2025" for `2025-08`. A bare month is parsed as UTC, so it is formatted in UTC too. */
export function formatMonth(month: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(month))
}
