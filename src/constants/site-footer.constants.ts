import type { LinkProps } from "@tanstack/react-router"

import { FEED_PATHS, LLMS_TXT_PATH } from "@/constants/site-files.constants"
import { siteConfig } from "@/config/site.config"

import * as m from "@/paraglide/messages.js"
import { localizeHref } from "@/paraglide/runtime.js"

export const VIRASTACK_START_URL = "https://virastack.com/start"

type SiteFooterLink = { id: string; label: string } & (
  | { to: NonNullable<LinkProps["to"]> }
  | {
      href: string
      /** Links to other sites open in a new tab, as everywhere on this site. */
      external?: boolean
    }
)

type SiteFooterGroup = { id: string; label: string; links: SiteFooterLink[] }

/**
 * The pages that are not in the header's menu, then the site's own files and code.
 * A function, so the labels and addresses follow the locale of the current request.
 */
export const getSiteFooterGroups = (): SiteFooterGroup[] => [
  {
    id: "personal",
    label: m.footer_group_personal(),
    links: [
      { id: "experiences", to: "/{-$lang}/experiences", label: m.experiences_title() },
      { id: "notes", to: "/{-$lang}/notes", label: m.nav_notes() },
      { id: "library", to: "/{-$lang}/library", label: m.library_title() },
      { id: "films", to: "/{-$lang}/films", label: m.films_title() },
      { id: "journey", to: "/{-$lang}/journey", label: m.journey_title() },
      { id: "uses", to: "/{-$lang}/uses", label: m.uses_title() }
    ]
  },
  {
    id: "resources",
    label: m.footer_group_resources(),
    links: [
      { id: "bookmarks", to: "/{-$lang}/bookmarks", label: m.bookmarks_title() },
      { id: "rss", href: localizeHref(FEED_PATHS.blog), label: "RSS" },
      // One file covers both languages.
      { id: "llms", href: LLMS_TXT_PATH, label: "llms.txt" },
      {
        id: "source",
        href: siteConfig.links.repo,
        label: m.footer_source_code(),
        external: true
      }
    ]
  }
]
