import * as m from "@/paraglide/messages.js"

/** The target of the header's skip link. Every page's `main` has this id. */
export const MAIN_CONTENT_ID = "content"

/** The home page section ids, for links that open the page at a section. */
export const HOME_SECTIONS = {
  projects: "projects",
  blog: "blog"
} as const

type SiteNavLink = {
  id: string
  to: "/{-$lang}/projects" | "/{-$lang}/blog" | "/{-$lang}/about"
  label: string
}

/**
 * What he makes, what he writes, who he is. The other pages are in the footer.
 * A function, so the labels follow the locale of the current request.
 */
export const getSiteNavLinks = (): SiteNavLink[] => [
  { id: "projects", to: "/{-$lang}/projects", label: m.nav_projects() },
  { id: "blog", to: "/{-$lang}/blog", label: m.nav_blog() },
  { id: "about", to: "/{-$lang}/about", label: m.nav_about() }
]
