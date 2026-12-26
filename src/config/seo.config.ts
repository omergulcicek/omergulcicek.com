import { FEED_PATHS } from "@/constants/site-files.constants"
import { SITE_PAGES } from "@/constants/site-pages.constants"
import type { SitePage } from "@/constants/site-pages.constants"
import { siteConfig } from "@/config/site.config"

import { getShareCardUrl } from "@/helpers/get-share-card-url"
import { canonicalLink, hreflangLinks, localizedUrl } from "@/helpers/localized-url"

import * as m from "@/paraglide/messages.js"
import { getLocale, localizeHref } from "@/paraglide/runtime.js"
import type { Locale } from "@/paraglide/runtime.js"

const OG_LOCALES: Record<Locale, string> = { en: "en_US", tr: "tr_TR" }

const WEBSITE_ID = `${siteConfig.url}/#website`
const PERSON_ID = `${siteConfig.url}/#person`

type ShareTags = {
  title: string
  description: string
  url: string
  /** The page's path without the locale prefix, which its share card is named after. */
  path: string
  locale: Locale
  type?: "website" | "article"
}

/** The tags of a page's title, its description and its preview where the link is shared. */
export function shareMeta({ title, description, url, path, locale, type = "website" }: ShareTags) {
  const image = getShareCardUrl(path, locale)

  return [
    { name: "description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:locale", content: OG_LOCALES[locale] },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: title },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image }
  ]
}

/** The tags every page shares. The router keeps the deepest route's tag of each name. */
export function seoHeadMeta({ isNotFound }: { isNotFound: boolean }) {
  return [
    { title: isNotFound ? withSiteName(m.not_found_title()) : siteConfig.name },
    { name: "author", content: siteConfig.name },
    // A missing page says nothing about indexing beyond "do not".
    { name: "robots", content: isNotFound ? "noindex" : "index, follow, max-image-preview:large" },
    { name: "google-site-verification", content: siteConfig.googleSiteVerification },
    { property: "og:site_name", content: siteConfig.name },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:creator", content: "@omergulcicek" }
  ]
}

/** Lets feed readers find the feeds from any page. */
export function feedLinks() {
  const type = "application/rss+xml"

  return [
    { rel: "alternate", type, title: m.nav_blog(), href: localizeHref(FEED_PATHS.blog) },
    { rel: "alternate", type, title: m.nav_notes(), href: FEED_PATHS.notes }
  ]
}

export const withSiteName = (title: string) => `${title} · ${siteConfig.name}`

/** A JSON-LD script for `head().scripts`. `<` is escaped, so no text can close the tag. */
export function jsonLd(...graph: Record<string, unknown>[]) {
  const data = { "@context": "https://schema.org", "@graph": graph }

  return {
    type: "application/ld+json",
    children: JSON.stringify(data).replaceAll("<", "\\u003c")
  }
}

function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: ["tr", "en"],
    publisher: { "@id": PERSON_ID }
  }
}

export function personJsonLd(locale: Locale) {
  const { github, linkedin, npm, x } = siteConfig.links

  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}/img/omer-gulcicek.webp`,
    jobTitle: m.person_job_title({}, { locale }),
    sameAs: [github, linkedin, x, npm]
  }
}

/** The way from the home page to a page, which is last. */
export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, url }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: url
    }))
  }
}

/** The step of a page of `SITE_PAGES` in a breadcrumb. */
export const pageStep = ({ path, label }: SitePage, locale: Locale) => ({
  name: label(locale),
  url: localizedUrl(path, locale)
})

/** Everything a page of `SITE_PAGES` puts in its head. */
export function pageHead(page: SitePage) {
  const { path, type } = page
  const locale = getLocale()
  const url = localizedUrl(path, locale)
  const isHome = path === "/"
  const title = page.title(locale)
  const description = page.description(locale)

  return {
    meta: [
      { title: isHome ? title : withSiteName(title) },
      ...shareMeta({ title, description, url, path, locale })
    ],
    links: [canonicalLink(path), ...hreflangLinks(path)],
    scripts: [
      jsonLd(
        {
          "@type": type,
          "@id": url,
          url,
          name: title,
          description,
          inLanguage: locale,
          isPartOf: { "@id": WEBSITE_ID },
          ...(type === "ProfilePage" && { mainEntity: { "@id": PERSON_ID } })
        },
        websiteJsonLd(),
        personJsonLd(locale),
        ...(isHome
          ? []
          : [breadcrumbJsonLd([pageStep(SITE_PAGES.home, locale), pageStep(page, locale)])])
      )
    ]
  }
}
