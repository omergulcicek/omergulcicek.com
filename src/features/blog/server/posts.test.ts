import { describe, expect, it } from "vitest"

import { HOME_THUMBNAILS } from "@/features/blog/constants/home-thumbnails.constants"
import { POST_THUMBNAILS } from "@/features/blog/constants/post-thumbnails.constants"
import { pickHomePosts } from "@/features/blog/helpers/pick-home-posts"
import { readPosts } from "@/features/blog/server/posts"
import { locales } from "@/paraglide/runtime.js"

/** Fits one line of the list at full width, so a longer one would be cut. */
const MAX_SUMMARY_LENGTH = 60

describe("readPosts", () => {
  it.each(locales)("reads every %s file and fills the home page with five posts", (locale) => {
    const { featured, latest } = pickHomePosts(readPosts("blog", locale))

    expect(featured.length).toBeGreaterThan(0)
    expect(featured.length + latest.length).toBe(5)
  })

  it.each(locales)("keeps the drawings of the %s home page in its own map", (locale) => {
    const { featured, latest } = pickHomePosts(readPosts("blog", locale))
    const misplaced = [...featured, ...latest].filter(
      ({ slug }) => POST_THUMBNAILS[slug] && !HOME_THUMBNAILS[slug]
    )

    expect(misplaced.map(({ slug }) => slug)).toEqual([])
  })

  it.each([
    ["blog", "tr"],
    ["blog", "en"],
    ["notes", "tr"]
  ] as const)(
    "gives every published post in %s/%s a short summary of its own",
    (category, locale) => {
      const posts = readPosts(category, locale)
      const invalid = posts.filter(({ summary }) => !summary || summary.length > MAX_SUMMARY_LENGTH)

      expect(invalid.map(({ slug }) => slug)).toEqual([])
      expect(new Set(posts.map(({ summary }) => summary)).size).toBe(posts.length)
    }
  )

  it("writes the summary into every published file, so no list falls back to the description", () => {
    const files = import.meta.glob<string>("/content/**/*.mdx", {
      eager: true,
      import: "default",
      query: "?raw"
    })
    const missing = Object.keys(files).filter((path) => !/^summary: "/m.test(files[path] ?? ""))

    expect(Object.keys(files).length).toBeGreaterThan(0)
    expect(missing).toEqual([])
  })

  it("lists the same Turkish notes in every language", () => {
    const notes = readPosts("notes", "tr")

    expect(notes.length).toBeGreaterThan(0)
    expect(readPosts("notes", "en")).toEqual(notes)
  })

  it.each(locales)("keeps the notes out of the %s blog and home page", (locale) => {
    const notes = new Set(readPosts("notes", locale).map(({ slug }) => slug))
    const posts = readPosts("blog", locale)
    const { featured, latest } = pickHomePosts(posts)

    expect([...posts, ...featured, ...latest].filter(({ slug }) => notes.has(slug))).toEqual([])
  })
})
