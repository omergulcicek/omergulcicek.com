import { siteConfig } from "@/config/site.config"

import { baseLocale, getLocale, locales, localizeHref } from "@/paraglide/runtime.js"
import type { Locale } from "@/paraglide/runtime.js"

/** The `{-$lang}` route param of the current locale. The base locale has no URL prefix. */
export function getLangParam() {
  const locale = getLocale()

  return locale === baseLocale ? undefined : locale
}

/** The absolute URL of a path, such as `/users`, in the given locale. */
export function localizedUrl(path: string, locale: Locale) {
  return `${siteConfig.url}${localizeHref(path, { locale })}`
}

/** The address search engines should index for a page, without its search params. */
export function canonicalLink(path: string) {
  return { rel: "canonical", href: localizedUrl(path, getLocale()) }
}

/** The `hreflang` alternates of a page, for a route's `head().links`. */
export function hreflangLinks(path: string) {
  return [
    ...locales.map((locale) => ({
      rel: "alternate",
      hrefLang: locale,
      href: localizedUrl(path, locale)
    })),
    { rel: "alternate", hrefLang: "x-default", href: localizedUrl(path, baseLocale) }
  ]
}

/**
 * The address of a page in the other language. Search params are left out: a value such as
 * `?tag=yapay-zeka` belongs to one language.
 */
export function alternateLocaleHref(pathname: string): { locale: Locale; href: string } {
  const locale = getLocale() === "tr" ? "en" : "tr"

  return { locale, href: localizeHref(pathname, { locale }) }
}
