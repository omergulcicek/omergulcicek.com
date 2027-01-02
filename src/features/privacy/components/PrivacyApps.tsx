import { Link } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"

import { getLangParam } from "@/helpers/localized-url"

import { PageHeader } from "@/components/shared/PageHeader"
import * as m from "@/paraglide/messages.js"

/** The apps with a policy of their own. */
const APPS = [
  { to: "/{-$lang}/privacy/pelerin", name: "Pelerin", summary: m.privacy_pelerin_summary },
  { to: "/{-$lang}/privacy/portre", name: "Portre", summary: m.privacy_portre_summary },
  { to: "/{-$lang}/privacy/siper", name: "Siper", summary: m.privacy_siper_summary }
] as const

/** The content of the privacy page. */
export function PrivacyApps() {
  return (
    <section aria-labelledby="privacy-title" className="flex flex-col gap-7">
      <PageHeader
        id="privacy-title"
        title={m.privacy_title()}
        description={m.privacy_description()}
      />
      <ul aria-label={m.privacy_list_label()} className="flex flex-col gap-3">
        {APPS.map(({ to, name, summary }) => (
          <li key={to}>
            <Link
              to={to}
              params={{ lang: getLangParam() }}
              className="group flex items-center justify-between gap-4 rounded-xl p-4 ring-1 ring-foreground/10 transition-colors duration-150 ease-out outline-none hover:bg-secondary focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <span className="flex flex-col gap-0.5">
                <span className="font-medium">{name}</span>
                <span className="text-sm text-balance text-muted-foreground">{summary()}</span>
              </span>
              <ArrowRightIcon
                aria-hidden
                className="size-4 shrink-0 text-muted-foreground transition-[translate] duration-200 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
