// @vitest-environment node
import { existsSync } from "node:fs"

import { describe, expect, it } from "vitest"

import { SITE_PAGES } from "@/constants/site-pages.constants"
import { siteConfig } from "@/config/site.config"

import { getShareCardUrl } from "@/helpers/get-share-card-url"

import { postMarkdownResponse } from "@/features/blog/server/post-markdown.server"
import { readDrafts, readPosts } from "@/features/blog/server/posts"
import { locales } from "@/paraglide/runtime.js"
import { Route as EnglishFeedRoute } from "@/routes/en/feed[.]xml"
import { Route as FeedRoute } from "@/routes/feed[.]xml"
import { Route as LlmsFullRoute } from "@/routes/llms-full[.]txt"
import { Route as LlmsRoute } from "@/routes/llms[.]txt"
import { Route as NotesFeedRoute } from "@/routes/notes/feed[.]xml"
import { Route as SitemapRoute } from "@/routes/sitemap[.]xml"

/** Turning every post into Markdown takes a second, and much longer while the computer is busy. */
const ALL_POSTS_TIMEOUT = 30_000

type FileRoute = { options: { server?: { handlers?: unknown } } }

async function read(route: FileRoute) {
  const { GET } = route.options.server?.handlers as { GET: () => Response | Promise<Response> }
  return (await GET()).text()
}

const url = (path: string) => `${siteConfig.url}${path}`
const posts = [...readPosts("blog", "tr"), ...readPosts("blog", "en"), ...readPosts("notes", "tr")]

describe("sitemap.xml", () => {
  it("lists every page in both languages and every post once", async () => {
    const xml = await read(SitemapRoute)
    const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, location]) => location)

    expect(new Set(locations).size).toBe(locations.length)
    expect(locations).toHaveLength(Object.keys(SITE_PAGES).length * locales.length + posts.length)
    expect(locations).toContain(url("/en"))
    expect(locations).toContain(url("/notes/apex"))
  })

  it("links a translated post to its other version and dates it by its last change", async () => {
    const xml = await read(SitemapRoute)
    const [, entry = ""] = xml.split(`<loc>${url("/en/blog/what-is-ui-sdk")}</loc>`)
    const block = entry.slice(0, entry.indexOf("</url>"))

    // Edited the day before it was published, so the publish date counts.
    expect(block).toContain("<lastmod>2026-11-16T06:00:00.000Z</lastmod>")
    expect(block).toContain(`hreflang="tr" href="${url("/blog/ui-sdk-nedir")}"`)
    expect(block).toContain(`hreflang="x-default" href="${url("/blog/ui-sdk-nedir")}"`)
  })

  // The post only has the date of a bulk update of the old database.
  it.each(["/uses", "/blog/2022-css-istatistikleri"])(
    "gives no date to %s, whose last change is not known",
    async (path) => {
      const xml = await read(SitemapRoute)
      const [, entry = ""] = xml.split(`<loc>${url(path)}</loc>`)
      expect(entry).not.toBe("")

      expect(entry.slice(0, entry.indexOf("</url>"))).not.toContain("<lastmod>")
    }
  )
})

describe("feeds", () => {
  it.each([
    ["Turkish posts", FeedRoute, readPosts("blog", "tr").length],
    ["English posts", EnglishFeedRoute, readPosts("blog", "en").length],
    ["notes", NotesFeedRoute, readPosts("notes", "tr").length]
  ])("holds all the %s, newest first", async (_, route, count) => {
    const xml = await read(route)
    const dates = [...xml.matchAll(/<pubDate>(.*?)<\/pubDate>/g)].map(([, date = ""]) =>
      Date.parse(date)
    )

    expect(dates).toHaveLength(count)
    expect(dates).toEqual([...dates].sort((a, b) => b - a))
  })
})

it("lists every page and post in llms.txt", async () => {
  const text = await read(LlmsRoute)

  for (const { path } of Object.values(SITE_PAGES)) expect(text).toContain(`(${url(path)})`)
  for (const { slug } of posts) expect(text).toContain(`/${slug})`)
})

describe("drafts", () => {
  // Kept out of git, so there may be none to look for.
  const drafts = [
    ...locales.flatMap((locale) => readDrafts("blog", locale)),
    ...readDrafts("notes", "tr")
  ]

  it.each([
    ["sitemap.xml", SitemapRoute],
    ["feed.xml", FeedRoute],
    ["en/feed.xml", EnglishFeedRoute],
    ["notes/feed.xml", NotesFeedRoute],
    ["llms.txt", LlmsRoute],
    ["llms-full.txt", LlmsFullRoute]
  ])(
    "stay out of %s",
    async (_, route) => {
      const text = await read(route)

      expect(
        // The whole address, because a slug alone can also be the name of a project.
        drafts.filter(
          ({ category, slug, title }) =>
            new RegExp(`/${category}/${slug}(?![\\w-])`).test(text) || text.includes(title)
        )
      ).toEqual([])
    },
    ALL_POSTS_TIMEOUT
  )

  it("have no Markdown version", () => {
    for (const { category, slug } of drafts) {
      expect(postMarkdownResponse(category, slug).status).toBe(404)
    }
  })
})

describe("Markdown versions", () => {
  it(
    "exist for every post",
    () => {
      const failed = posts.filter(
        ({ category, slug }) => postMarkdownResponse(category, slug).status !== 200
      )
      expect(failed.map(({ slug }) => slug)).toEqual([])
    },
    ALL_POSTS_TIMEOUT
  )

  it("follow a retired post to its replacement", () => {
    const response = postMarkdownResponse("blog", "nextjs-15-boilerplate")

    expect(response.status).toBe(301)
    expect(response.headers.get("Location")).toBe(url("/blog/virastack-start.md"))
  })
})

it("has a share card for every post; `pnpm share-cards` draws the missing ones", () => {
  const missing = posts.filter(
    ({ category, slug, locale }) =>
      !existsSync(getShareCardUrl(`/${category}/${slug}`, locale).replace(siteConfig.url, "public"))
  )
  expect(missing.map(({ slug }) => slug)).toEqual([])
})
