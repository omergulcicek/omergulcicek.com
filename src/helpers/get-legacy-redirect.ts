/** Pages that were renamed or folded into another one, without the locale prefix. */
export const MOVED_PATHS: Readonly<Partial<Record<string, string>>> = {
  "/setup": "/uses",
  "/workspace": "/uses",
  "/stack": "/uses",
  "/services": "/about",
  "/brand": "/about"
}

/**
 * Where an address of an earlier version of the site leads now, or null when it never moved. The
 * language and the search params are kept, and every address gets there in one step.
 */
export function getLegacyRedirect({ pathname, search }: Pick<URL, "pathname" | "search">) {
  // Share cards had no file extension. Networks keep the image address of an old post for years.
  if (/^\/og\/(?:tr|en)(?:\/[a-z0-9-]+)*$/.test(pathname)) return `${pathname}.png`

  const [, locale, rest = ""] = /^(?:\/(tr|en)(?=\/|$))?(.*?)\/?$/.exec(pathname) ?? []
  // Turkish has no prefix, so `/tr` goes away in the same step.
  const prefix = locale === "en" ? "/en" : ""
  if (rest === "/virastack") return "https://virastack.com"

  const moved = MOVED_PATHS[rest]
  if (moved) return `${prefix}${moved}${search}`

  // Notes are only written in Turkish, so they have one feed.
  if (rest === "/notlar/feed.xml" || (prefix && rest === "/notes/feed.xml")) {
    return "/notes/feed.xml"
  }
  if (/^\/notlar(?:\/[^/]+)?$/.test(rest)) {
    return `${prefix}${rest.replace("/notlar", "/notes")}${search}`
  }

  return null
}
