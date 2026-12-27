import { useLocation } from "@tanstack/react-router"
import { LanguagesIcon } from "lucide-react"

import { alternateLocaleHref } from "@/helpers/localized-url"

import { headerButtonClass } from "@/components/layout/header-button.styles"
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
      className={headerButtonClass}
    >
      <LanguagesIcon aria-hidden className="hidden size-4 sm:block" />
      {locale.toUpperCase()}
    </a>
  )
}
