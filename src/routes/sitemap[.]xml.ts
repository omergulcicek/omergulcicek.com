import { createFileRoute } from "@tanstack/react-router"

import { SITE_PAGES } from "@/constants/site-pages.constants"

import { buildSitemap } from "@/helpers/build-sitemap"
import type { SitemapEntry } from "@/helpers/build-sitemap"
import { hreflangLinks, localizedUrl } from "@/helpers/localized-url"

import { getPostAlternates, getPostUrl } from "@/features/blog/helpers/post-links"
import { sortPosts } from "@/features/blog/helpers/sort-posts"
import { readPosts } from "@/features/blog/server/posts"
import { locales } from "@/paraglide/runtime.js"
import type { Locale } from "@/paraglide/runtime.js"

/** The pages that list posts change with every new one. The last change of the others is not known. */
function getLastModified(path: string, locale: Locale) {
  if (path !== SITE_PAGES.home.path && path !== SITE_PAGES.blog.path && path !== "/notes") {
    return undefined
  }
  return sortPosts(readPosts(path === "/notes" ? "notes" : "blog", locale))[0]?.publishedAt
}

/** Every page in both languages, then every published post once, in the language it is written in. */
function getEntries(): SitemapEntry[] {
  const pages = Object.values(SITE_PAGES).flatMap(({ path }) =>
    locales.map((locale) => ({
      url: localizedUrl(path, locale),
      lastModified: getLastModified(path, locale),
      alternates: hreflangLinks(path)
    }))
  )
  const posts = [
    ...locales.flatMap((locale) => sortPosts(readPosts("blog", locale))),
    ...sortPosts(readPosts("notes", "tr"))
  ].map((post) => ({
    url: getPostUrl(post),
    lastModified: post.updatedAt ?? undefined,
    alternates: getPostAlternates(post)
  }))

  return [...pages, ...posts]
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildSitemap(getEntries()), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600"
          }
        })
    }
  }
})
