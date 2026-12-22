/** A fixed time zone keeps the server and the browser on the same day. */
export const POST_TIME_ZONE = "Europe/Istanbul"

/** "11 Kas 2026". */
export function formatPostDate(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: POST_TIME_ZONE
  }).format(new Date(iso))
}
