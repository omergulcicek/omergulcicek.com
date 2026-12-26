import { describe, expect, it } from "vitest"

import { pickHomePosts } from "@/features/blog/helpers/pick-home-posts"

const post = (slug: string, day: number, featuredRank: number | null = null) => ({
  slug,
  title: slug,
  tags: [],
  publishedAt: `2026-12-0${day}T09:00:00+00:00`,
  featuredRank
})
const slugs = (posts: { slug: string }[]) => posts.map(({ slug }) => slug)

describe("pickHomePosts", () => {
  it("puts three featured posts in rank order, then the two latest others", () => {
    const { featured, latest } = pickHomePosts([
      post("a", 1),
      post("second", 2, 2),
      post("b", 3),
      post("third", 4, 3),
      post("first", 5, 1),
      post("c", 6)
    ])

    expect(slugs(featured)).toEqual(["first", "second", "third"])
    expect(slugs(latest)).toEqual(["c", "b"])
  })

  it("fills up to five with latest posts when fewer are featured", () => {
    const { featured, latest } = pickHomePosts([
      post("a", 1),
      post("b", 2),
      post("c", 3),
      post("d", 4),
      post("only", 5, 1)
    ])

    expect(slugs(featured)).toEqual(["only"])
    expect(slugs(latest)).toEqual(["d", "c", "b", "a"])
  })
})
