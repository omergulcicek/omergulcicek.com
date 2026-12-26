import { ArrowUpRightIcon } from "lucide-react"
import { Portre } from "portre/react"

import { PORTRE_ID } from "@/constants/portre.constants"
import { siteConfig } from "@/config/site.config"

import { EmphasizedText } from "@/components/shared/EmphasizedText"
import { PageHeader } from "@/components/shared/PageHeader"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

/** The character of the logo from head to toe, what it is made with and where to read more. */
export function AboutLogo() {
  const links = [
    {
      label: "portre.io",
      href: getLocale() === "tr" ? "https://portre.io/tr" : "https://portre.io"
    },
    { label: "GitHub", href: "https://github.com/omergulcicek/portre" },
    { label: "npm", href: "https://www.npmjs.com/package/portre" }
  ]

  return (
    // As on the about page: the words on the left, the picture beside them from `sm`.
    <section
      aria-labelledby="brand-title"
      className="grid gap-x-10 gap-y-8 sm:grid-cols-[1fr_13.5rem]"
    >
      <div className="flex flex-col gap-5">
        <PageHeader id="brand-title" title={m.nav_brand()} description={m.brand_description()} />
        <p className="leading-relaxed text-balance text-muted-foreground">
          <EmphasizedText message={m.brand_try()} />
        </p>
        <ul aria-label={m.brand_links_label()} className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-1 rounded-sm py-0.5 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <span className="underline decoration-transparent underline-offset-4 transition-colors duration-150 ease-out group-hover:decoration-muted-foreground">
                  {label}
                </span>
                <ArrowUpRightIcon aria-hidden className="size-4 text-muted-foreground" />
                <span className="sr-only">({m.projects_opens_new_tab()})</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <Portre id={PORTRE_ID} title={siteConfig.name} size={360} fullBody />
      </div>
    </section>
  )
}
