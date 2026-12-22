import { SITE_PAGES } from "@/constants/site-pages.constants"
import {
  breadcrumbJsonLd,
  jsonLd,
  pageStep,
  personJsonLd,
  shareMeta,
  withSiteName
} from "@/config/seo.config"

import { getShareCardUrl } from "@/helpers/get-share-card-url"

import { getPostAlternates, getPostUrl } from "@/features/blog/helpers/post-links"
import { getTagLabel } from "@/features/blog/helpers/post-tags"
import type { PostDetail } from "@/features/blog/schemas/post.schema"

/**
 * The head of a post's page. A post is written in one language, so its canonical address is that
 * language's, also when it is read under the other prefix. Only a translated post has alternates.
 */
export function getPostHead(post: PostDetail) {
  const { category, slug, locale, title, description, tags, publishedAt, updatedAt } = post
  const url = getPostUrl(post)
  const path = `/${category}/${slug}`
  const person = personJsonLd(locale)

  return {
    meta: [
      { title: withSiteName(title) },
      ...shareMeta({ title, description, url, path, locale, type: "article" }),
      ...(publishedAt
        ? [
            { property: "article:published_time", content: publishedAt },
            ...(updatedAt ? [{ property: "article:modified_time", content: updatedAt }] : [])
          ]
        : // A draft only opens under `pnpm dev`.
          [{ name: "robots", content: "noindex" }])
    ],
    links: [
      { rel: "canonical", href: url },
      ...getPostAlternates(post).map((alternate) => ({ rel: "alternate", ...alternate })),
      // The same text for agents.
      { rel: "alternate", type: "text/markdown", href: `${url}.md` }
    ],
    scripts: [
      jsonLd(
        {
          "@type": "BlogPosting",
          "@id": url,
          url,
          mainEntityOfPage: url,
          headline: title,
          description,
          inLanguage: locale,
          keywords: tags.map((tag) => getTagLabel(tag, locale)),
          image: getShareCardUrl(path, locale),
          ...(publishedAt && { datePublished: publishedAt }),
          ...(publishedAt && updatedAt && { dateModified: updatedAt }),
          author: { "@id": person["@id"] },
          publisher: { "@id": person["@id"] }
        },
        person,
        breadcrumbJsonLd([
          pageStep(SITE_PAGES.home, locale),
          pageStep(SITE_PAGES[category], locale),
          { name: title, url }
        ])
      )
    ]
  }
}
