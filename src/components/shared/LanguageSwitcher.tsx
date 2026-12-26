import { useLocation } from "@tanstack/react-router"

import { alternateLocaleHref } from "@/helpers/localized-url"

import * as m from "@/paraglide/messages.js"

/**
 * Opens the same page in the other language. The URL alone holds the language, so a plain link is
 * enough; it loads a new document, which keeps the server HTML and the URL in agreement.
 */
export function LanguageSwitcher() {
  const pathname = useLocation({ select: (location) => location.pathname })
  const { locale, href } = alternateLocaleHref(pathname)

  return (
    <a
      href={href}
      hrefLang={locale}
      lang={locale}
      // In the language of the target page, for the people who look for it.
      aria-label={m.language_switch_label({}, { locale })}
      // The `after` box widens the touch area without moving the text off the column's edge.
      className="relative shrink-0 rounded-sm py-1 font-mono text-mono-sm text-muted-foreground transition-colors duration-150 ease-out outline-none after:absolute after:top-1/2 after:left-1/2 after:size-10 after:-translate-1/2 hover:text-foreground focus-visible:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      {locale.toUpperCase()}
    </a>
  )
}
