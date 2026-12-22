import { Link } from "@tanstack/react-router"

import { getSiteFooterGroups, VIRASTACK_START_URL } from "@/constants/site-footer.constants"

import { getLangParam } from "@/helpers/localized-url"
import { splitEmphasis } from "@/helpers/split-emphasis"

import { FooterForest } from "@/components/layout/FooterForest"
import * as m from "@/paraglide/messages.js"

/** The current page is marked as in the header's menu, with a fainter line. */
const linkClass =
  "relative block rounded-sm py-2 transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-[current=page]:text-foreground aria-[current=page]:after:dashed-underline aria-[current=page]:after:bottom-1 aria-[current=page]:after:opacity-50 sm:py-1 sm:aria-[current=page]:after:bottom-0"

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-12 w-full max-w-2xl px-4 text-sm text-muted-foreground sm:mt-16 sm:px-6 md:px-0">
      <FooterForest />
      <div aria-hidden className="dashed-divider" />

      <div className="flex flex-col gap-4 py-6">
        <nav aria-label={m.footer_links_label()} className="flex flex-col gap-1 sm:gap-2">
          {getSiteFooterGroups().map((group) => (
            <div key={group.id} className="grid min-[18rem]:grid-cols-[5.5rem_minmax(0,1fr)]">
              <p id={`footer-${group.id}`} className="py-2 text-foreground sm:py-1">
                {group.label}
              </p>
              <ul
                aria-labelledby={`footer-${group.id}`}
                className="flex flex-wrap gap-x-4 sm:gap-x-5"
              >
                {group.links.map((link) => (
                  <li key={link.id}>
                    {"to" in link ? (
                      <Link
                        to={link.to}
                        params={{ lang: getLangParam() }}
                        activeOptions={{ exact: true, includeSearch: false }}
                        className={linkClass}
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        {...(link.external && { target: "_blank", rel: "noreferrer" })}
                        className={linkClass}
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <p className="text-balance">
          {splitEmphasis(m.footer_built_with()).map(({ text, emphasized }) =>
            emphasized ? (
              <a
                key={text}
                href={VIRASTACK_START_URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm py-2 text-foreground underline decoration-muted-foreground/50 underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:py-1"
              >
                {text}
              </a>
            ) : (
              text
            )
          )}
        </p>
      </div>
    </footer>
  )
}
