import { useMemo } from "react"

import { useQuery } from "@tanstack/react-query"

import { SITE_PAGES } from "@/constants/site-pages.constants"
import { siteConfig } from "@/config/site.config"

import { buildSearchIndex } from "@/helpers/search-items"
import type { SearchGroup, SearchItem } from "@/helpers/search-items"

import { SearchDialog } from "@/components/shared/SearchDialog"
import { postsQueryOptions } from "@/features/blog/api/post.queries"
import type { Post, PostCategory } from "@/features/blog/schemas/post.schema"
import { BOOKMARK_GROUPS } from "@/features/bookmarks/constants/bookmarks.constants"
import { BOOKS } from "@/features/books/constants/books.constants"
import { CVS } from "@/features/experiences/constants/cv.constants"
import { getExperiences } from "@/features/experiences/constants/experiences.constants"
import { TITLE_GROUPS, VIDEO_GROUPS } from "@/features/films/constants/films.constants"
import { getMilestones } from "@/features/milestones/constants/milestones.constants"
import { ARCHIVED_PROJECTS } from "@/features/projects/constants/archived-projects.constants"
import { ALL_PROJECTS } from "@/features/projects/constants/projects.constants"
import { USES_SECTIONS } from "@/features/uses/constants/uses.constants"
import * as m from "@/paraglide/messages.js"
import { getLocale, localizeHref } from "@/paraglide/runtime.js"

function toPostItems(category: PostCategory, posts: readonly Post[] = []): SearchItem[] {
  // Notes only exist in Turkish, so from an English page they are in the other language.
  const isTranslated = category === "blog" || getLocale() === "tr"
  const locale = isTranslated ? getLocale() : "tr"

  return posts.map(({ slug, title, summary, tags }) => ({
    id: `${category}-${slug}`,
    label: title,
    detail: summary,
    keywords: tags,
    href: localizeHref(`/${category}/${slug}`, { locale }),
    reload: !isTranslated,
    lang: isTranslated ? undefined : locale
  }))
}

const POST_LIMIT = 10

/** Everything on the site, in the current language. Pages and posts come first: they are what people look for. */
function getGroups(blog?: readonly Post[], notes?: readonly Post[]): SearchGroup[] {
  const locale = getLocale()

  return [
    {
      id: "pages",
      heading: m.search_group_pages(),
      suggested: true,
      items: Object.entries(SITE_PAGES).map(([id, page]) => ({
        id: `page-${id}`,
        // By name only: a word of its description would put a page above the posts about it.
        label: id === "home" ? m.search_home() : page.label(locale),
        href: localizeHref(page.path)
      }))
    },
    { id: "blog", heading: m.nav_blog(), limit: POST_LIMIT, items: toPostItems("blog", blog) },
    { id: "notes", heading: m.nav_notes(), limit: POST_LIMIT, items: toPostItems("notes", notes) },
    {
      id: "projects",
      heading: m.nav_projects(),
      items: [...ALL_PROJECTS, ...ARCHIVED_PROJECTS].map(({ id, title, description, href }) => ({
        id: `project-${id}`,
        label: title(),
        detail: description(),
        href,
        external: true
      }))
    },
    {
      id: "bookmarks",
      heading: m.bookmarks_title(),
      items: BOOKMARK_GROUPS.flatMap(({ label, bookmarks }) =>
        bookmarks.map(({ id, title, description, url }) => ({
          id: `bookmark-${id}`,
          label: title,
          detail: description[locale],
          keywords: [label()],
          href: url,
          external: true
        }))
      )
    },
    {
      id: "experiences",
      heading: m.experiences_title(),
      items: [
        ...getExperiences().map(({ id, company, brands, role, summary = "" }) => ({
          id: `experience-${id}`,
          label: company,
          detail: role,
          keywords: [...(brands ?? []).map(({ name }) => name), summary],
          href: localizeHref(SITE_PAGES.experiences.path)
        })),
        { id: "cv", label: "CV", detail: "PDF", href: CVS[locale].file, external: true }
      ]
    },
    {
      id: "library",
      heading: m.library_title(),
      items: BOOKS.map(({ id, title, authors }) => ({
        id: `book-${id}`,
        label: title,
        detail: authors.join(", "),
        href: `${localizeHref(SITE_PAGES.library.path)}?q=${encodeURIComponent(title)}`
      }))
    },
    {
      id: "films",
      heading: m.films_title(),
      items: [
        ...TITLE_GROUPS.flatMap(({ label, titles }) =>
          titles.map(({ id, title, url }) => ({
            id: `film-${id}`,
            label: title,
            detail: label(),
            href: url,
            external: true
          }))
        ),
        ...VIDEO_GROUPS.flatMap(({ label, videos }) =>
          videos.map(({ id, title, channel, url }) => ({
            id: `film-${id}`,
            label: title[locale],
            detail: channel,
            keywords: [label()],
            href: url,
            external: true
          }))
        )
      ]
    },
    {
      id: "uses",
      heading: m.uses_title(),
      items: USES_SECTIONS.flatMap(({ title, items }) =>
        items.map(({ name, note }) => ({
          id: `uses-${name}`,
          label: name,
          detail: note?.(),
          keywords: [title()],
          href: localizeHref(SITE_PAGES.uses.path)
        }))
      )
    },
    {
      id: "journey",
      heading: m.journey_title(),
      items: getMilestones().map(({ id, year, title, description }) => ({
        id: `milestone-${id}`,
        label: title,
        detail: String(year),
        keywords: description ? [description] : [],
        href: localizeHref(SITE_PAGES.journey.path)
      }))
    },
    {
      id: "contact",
      heading: m.search_group_contact(),
      items: [
        { id: "github", label: "GitHub", href: siteConfig.links.github, external: true },
        { id: "x", label: "X", keywords: ["Twitter"], href: siteConfig.links.x, external: true },
        { id: "linkedin", label: "LinkedIn", href: siteConfig.links.linkedin, external: true },
        {
          id: "mail",
          label: siteConfig.email,
          keywords: ["mail", "e-posta", "email"],
          href: `mailto:${siteConfig.email}`,
          reload: true
        }
      ]
    }
  ]
}

type SiteSearchPanelProps = { onOpenChange: (open: boolean) => void }

/** The open search. A chunk of its own, since it brings the data of every page. */
export function SiteSearchPanel({ onOpenChange }: SiteSearchPanelProps) {
  const blog = useQuery(postsQueryOptions("blog", getLocale()))
  const notes = useQuery(postsQueryOptions("notes", getLocale()))
  // Prepares about 600 texts, so not on every key.
  const index = useMemo(
    () => buildSearchIndex(getGroups(blog.data, notes.data)),
    [blog.data, notes.data]
  )

  return (
    <SearchDialog
      open
      onOpenChange={onOpenChange}
      index={index}
      loading={blog.isPending || notes.isPending}
    />
  )
}
