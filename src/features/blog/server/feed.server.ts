import { FEED_PATHS } from "@/constants/site-files.constants"
import { SITE_PAGES } from "@/constants/site-pages.constants"
import { withSiteName } from "@/config/seo.config"
import { siteConfig } from "@/config/site.config"

import { localizedUrl } from "@/helpers/localized-url"

import { buildRssFeed } from "@/features/blog/helpers/build-rss-feed"
import { getPostUrl } from "@/features/blog/helpers/post-links"
import { getTagLabel } from "@/features/blog/helpers/post-tags"
import { sortPosts } from "@/features/blog/helpers/sort-posts"
import type { PostCategory } from "@/features/blog/schemas/post.schema"
import { readPosts } from "@/features/blog/server/posts"
import type { Locale } from "@/paraglide/runtime.js"

/** The RSS feed of a list: the published posts, never the drafts. */
export function feedResponse(category: PostCategory, locale: Locale) {
  const page = SITE_PAGES[category]
  const posts = sortPosts(readPosts(category, locale))
  const xml = buildRssFeed(
    {
      title: withSiteName(page.label(locale)),
      description: page.description(locale),
      url: localizedUrl(page.path, locale),
      feedUrl: localizedUrl(FEED_PATHS[category], locale),
      language: locale,
      author: `${siteConfig.email} (${siteConfig.name})`
    },
    posts.map((post) => ({
      title: post.title,
      url: getPostUrl(post),
      description: post.description,
      tags: post.tags.map((tag) => getTagLabel(tag, locale)),
      publishedAt: post.publishedAt
    }))
  )

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  })
}
