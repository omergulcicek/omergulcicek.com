import { existsSync } from "node:fs"

import { afterEach, describe, expect, it } from "vitest"

import { SITE_PAGES } from "@/constants/site-pages.constants"
import { pageHead } from "@/config/seo.config"
import { siteConfig } from "@/config/site.config"

import { localizedUrl } from "@/helpers/localized-url"

import { baseLocale, locales, overwriteGetLocale } from "@/paraglide/runtime.js"

const pages = Object.values(SITE_PAGES)

type Tag = { name?: string; property?: string; content?: string; title?: string }

const readMeta = (meta: Tag[], key: string) =>
  meta.find((tag) => tag.name === key || tag.property === key)?.content

afterEach(() => overwriteGetLocale(() => baseLocale))

describe.each(locales)("page heads in %s", (locale) => {
  it.each(pages)("fits the title and description of $path in a search result", (page) => {
    const title = page.title(locale)
    const description = page.description(locale)

    expect(title.length).toBeLessThanOrEqual(45)
    expect(description.length).toBeGreaterThanOrEqual(110)
    expect(description.length).toBeLessThanOrEqual(155)
    expect(`${title}${description}`).not.toContain("*")
  })

  it.each(pages)("describes $path the same way everywhere", (page) => {
    overwriteGetLocale(() => locale)
    const { meta, links, scripts } = pageHead(page)
    const url = localizedUrl(page.path, locale)

    expect(readMeta(meta, "og:url")).toBe(url)
    expect(links.filter(({ rel }) => rel === "canonical")).toEqual([
      { rel: "canonical", href: url }
    ])
    for (const key of ["description", "og:description", "twitter:description"]) {
      expect(readMeta(meta, key)).toBe(page.description(locale))
    }

    const { "@graph": graph } = JSON.parse(scripts[0]?.children ?? "")
    expect(graph[0]).toMatchObject({ "@type": page.type, url, inLanguage: locale })
  })

  it.each(pages)("has a share card for $path", (page) => {
    overwriteGetLocale(() => locale)
    const image = readMeta(pageHead(page).meta, "og:image") ?? ""

    expect(existsSync(image.replace(siteConfig.url, "public"))).toBe(true)
  })
})

it("gives every page its own title and description", () => {
  const texts = pages.flatMap((page) =>
    locales.flatMap((locale) => [page.title(locale), page.description(locale)])
  )
  expect(new Set(texts).size).toBe(texts.length)
})
