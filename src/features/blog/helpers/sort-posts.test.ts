import { expect, it } from "vitest"

import { sortPosts } from "@/features/blog/helpers/sort-posts"

const post = (slug: string, publishedAt: string) => ({
  slug,
  title: slug,
  publishedAt,
  tags: [],
  featuredRank: null
})

it("sorts the newest post first, across time zones", () => {
  const posts = [
    post("old", "2020-05-01T09:00:00+00:00"),
    post("new", "2026-12-01T09:00:00+00:00"),
    // An hour before "new", though its text sorts after it.
    post("middle", "2026-12-01T11:00:00+03:00")
  ]

  expect(sortPosts(posts).map(({ slug }) => slug)).toEqual(["new", "middle", "old"])
})
