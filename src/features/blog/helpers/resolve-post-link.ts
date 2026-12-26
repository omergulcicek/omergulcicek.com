import { LIVE_SITE_URL } from "@/constants/live-site.constants"
import { siteConfig } from "@/config/site.config"

import { MOVED_PATHS } from "@/helpers/get-legacy-redirect"

import { RETIRED_POSTS } from "@/features/blog/constants/retired-posts.constants"
import { toSlug } from "@/features/blog/helpers/to-slug"
import type { PostCategory } from "@/features/blog/schemas/post.schema"
import { localizeHref } from "@/paraglide/runtime.js"
import type { Locale } from "@/paraglide/runtime.js"

export type PostAddress = {
  category: PostCategory
  locale: Locale
  translationSlug: string | null
}

/** The path of a link to this site, written with or without the domain. Null for other sites. */
function getOwnPath(href: string) {
  if (href.startsWith("/") && !href.startsWith("//")) return href
  if (!URL.canParse(href)) return null

  const { hostname, pathname, search, hash } = new URL(href)
  const isOwn = hostname.replace(/^www\./, "") === new URL(LIVE_SITE_URL).hostname

  return isOwn ? `${pathname}${search}${hash}` : null
}

/**
 * The address a link inside a post leads to. The posts were written over the years for several
 * versions of the site, so a link can name the wrong section, a post that has moved, a trailing
 * slash or a post in the other language; each goes straight to the page it means, without a
 * redirect. Links to other sites and to places on the page stay as they are.
 */
export function resolvePostLink(
  href: string,
  locale: Locale,
  findPost: (slug: string) => PostAddress | undefined
) {
  const ownPath = getOwnPath(href)
  if (ownPath === null) return href

  const { pathname, searchParams, hash } = new URL(ownPath, siteConfig.url)
  const writtenPath = pathname.replace(/^\/en(?=\/|$)/, "").replace(/\/$/, "") || "/"
  const path = MOVED_PATHS[writtenPath] ?? writtenPath
  // A dot in the last part means a file, such as `/omergulcicek_cv.pdf`, which has no language.
  if (path.split("/").at(-1)?.includes(".")) return `${path}${hash}`

  const slug = /^\/(?:blog|notes)\/([^/]+)$/.exec(path)?.[1]
  if (slug !== undefined) {
    const currentSlug = RETIRED_POSTS[slug] ?? slug
    const post = findPost(currentSlug)
    if (post) {
      const hasTranslation = post.locale !== locale && post.translationSlug !== null
      const target = hasTranslation ? post.translationSlug : currentSlug
      const targetLocale = hasTranslation ? locale : post.locale

      return `${localizeHref(`/${post.category}/${target}`, { locale: targetLocale })}${hash}`
    }
  }

  // The lists filter by the slug of a tag, while older posts link with its label.
  const tag = searchParams.get("tag")
  if (tag !== null) searchParams.set("tag", toSlug(tag))
  const search = searchParams.size > 0 ? `?${searchParams}` : ""

  return `${localizeHref(path, { locale })}${search}${hash}`
}
