import { expect, it } from "vitest"

import { RETIRED_POSTS } from "@/features/blog/constants/retired-posts.constants"
import { resolvePostSlug } from "@/features/blog/helpers/resolve-post-slug"
import { readPostIndex } from "@/features/blog/server/posts"

it("sends a retired post to its replacement", () => {
  expect(resolvePostSlug("nextjs-15-boilerplate")).toEqual({
    kind: "moved",
    slug: "virastack-start"
  })
})

it("replaces every retired post with one that exists", () => {
  const index = readPostIndex()

  for (const [slug, replacement = ""] of Object.entries(RETIRED_POSTS)) {
    expect(index.has(slug)).toBe(false)
    expect(index.has(replacement)).toBe(true)
  }
})

it("lets a possible slug through and rejects any other text", () => {
  expect(resolvePostSlug("gitscout")).toEqual({ kind: "post" })
  expect(resolvePostSlug("../secret")).toEqual({ kind: "not-found" })
  expect(resolvePostSlug("Gitscout")).toEqual({ kind: "not-found" })
})
