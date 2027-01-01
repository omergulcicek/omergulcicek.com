import { existsSync, globSync, readFileSync } from "node:fs"

import { expect, it } from "vitest"

import { SITE_PAGES } from "@/constants/site-pages.constants"

import { parseFrontmatter } from "@/features/blog/helpers/parse-frontmatter"
import { locales } from "@/paraglide/runtime.js"

/** What each share card says. `pnpm share-cards` updates it together with the images. */
const cards = JSON.parse(readFileSync("scripts/share-cards.json", "utf8")) as Record<
  string,
  { title: string; description: string }
>

const posts = globSync("content/{blog,notes}/*/*.mdx").map((file) => {
  const [, category, locale, name = ""] = file.split("/")
  const { title, summary } = parseFrontmatter(readFileSync(file, "utf8"))
  return { id: `${locale}/${category}/${name.replace(/\.mdx$/, "")}`, title, summary }
})

it("has a share card for every page and post, and no others", () => {
  const pages = Object.values(SITE_PAGES).flatMap(({ path }) =>
    locales.map((locale) => `${locale}${path === "/" ? "" : path}`)
  )

  expect(Object.keys(cards).sort()).toEqual([...pages, ...posts.map(({ id }) => id)].sort())
  expect(Object.keys(cards).filter((id) => !existsSync(`public/og/${id}.png`))).toEqual([])
})

it.each(posts)("says the title and summary of $id on its card", ({ id, title, summary }) => {
  expect(cards[id]).toMatchObject({ title, description: summary })
})

it.each(locales)("only says on the cards in %s what the pages say", (locale) => {
  const messages = JSON.parse(readFileSync(`src/messages/${locale}.json`, "utf8")) as Record<
    string,
    unknown
  >
  const texts = Object.values(messages).map((text) => String(text).replaceAll("*", ""))
  const pageIds = Object.keys(cards).filter(
    (id) => id.startsWith(`${locale}/`) && !posts.some((post) => post.id === id)
  )

  expect(pageIds.length).toBeGreaterThan(0)
  for (const id of pageIds) {
    const { title = "", description = "" } = cards[id] ?? {}
    expect(texts, id).toContain(title)
    if (description) expect(texts, id).toContain(description)
  }
})
