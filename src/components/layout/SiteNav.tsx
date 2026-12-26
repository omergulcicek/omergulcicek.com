import { Link } from "@tanstack/react-router"

import { getSiteNavLinks } from "@/constants/site-nav.constants"

import { getLangParam } from "@/helpers/localized-url"

import { scrollingNavLinkClass } from "@/components/shared/scrolling-nav.styles"
import { ScrollingNav } from "@/components/shared/ScrollingNav"
import * as m from "@/paraglide/messages.js"

/** The site's menu. */
export function SiteNav() {
  return (
    <ScrollingNav label={m.nav_label()} className="*:gap-3 sm:scroll-fade-none sm:*:gap-5">
      {getSiteNavLinks().map(({ id, to, label }) => (
        <li key={id}>
          <Link
            to={to}
            params={{ lang: getLangParam() }}
            // Only the page itself counts as the current one, not the pages under it. A filter in
            // the search params does not change the page.
            activeOptions={{ exact: true, includeSearch: false }}
            className={scrollingNavLinkClass}
          >
            {label}
          </Link>
        </li>
      ))}
    </ScrollingNav>
  )
}
