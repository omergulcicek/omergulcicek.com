import { Link } from "@tanstack/react-router"
import { HouseIcon, LayoutGridIcon, NewspaperIcon, UserIcon } from "lucide-react"

import { MAIN_CONTENT_ID } from "@/constants/site-nav.constants"

import { getLangParam } from "@/helpers/localized-url"

import { NotFoundCover } from "@/components/shared/NotFoundCover"
import { PageHeader } from "@/components/shared/PageHeader"
import * as m from "@/paraglide/messages.js"

const TITLE_ID = "not-found-title"

/** The pages whose drawings are on the cover, in the same order. */
const getLinks = () =>
  [
    {
      id: "home",
      to: "/{-$lang}",
      icon: HouseIcon,
      label: m.not_found_home(),
      description: m.not_found_home_description()
    },
    {
      id: "projects",
      to: "/{-$lang}/projects",
      icon: LayoutGridIcon,
      label: m.nav_projects(),
      description: m.not_found_projects_description()
    },
    {
      id: "blog",
      to: "/{-$lang}/blog",
      icon: NewspaperIcon,
      label: m.nav_blog(),
      description: m.not_found_blog_description()
    },
    {
      id: "about",
      to: "/{-$lang}/about",
      icon: UserIcon,
      label: m.nav_about(),
      description: m.not_found_about_description()
    }
  ] as const

/** What an address that leads nowhere shows, a missing post's included. */
export function NotFound() {
  return (
    <main
      id={MAIN_CONTENT_ID}
      aria-labelledby={TITLE_ID}
      className="not-found mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-4 py-12 sm:px-6 md:px-0"
    >
      <PageHeader
        id={TITLE_ID}
        title={m.not_found_title()}
        description={m.not_found_description()}
      />
      <NotFoundCover />
      <nav aria-label={m.not_found_links_label()}>
        <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {getLinks().map(({ id, to, icon: Icon, label, description }) => (
            <li key={id}>
              <Link
                to={to}
                params={{ lang: getLangParam() }}
                activeOptions={{ exact: true }}
                data-page={id}
                className="group flex items-center gap-3 rounded-md py-2 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <span
                  aria-hidden
                  className="grid size-10 shrink-0 place-items-center rounded-md bg-card text-muted-foreground transition-colors duration-150 ease-out group-hover:text-foreground"
                >
                  <Icon className="size-4" strokeWidth={1.75} />
                </span>
                <span className="flex flex-col">
                  <span>{label}</span>
                  <span className="text-sm text-muted-foreground">{description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  )
}
