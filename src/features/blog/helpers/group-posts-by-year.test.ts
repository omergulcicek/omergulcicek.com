import { expect, it } from "vitest"

import { formatPostDate } from "@/features/blog/helpers/format-post-date"
import { groupPostsByYear } from "@/features/blog/helpers/group-posts-by-year"

const post = (slug: string, publishedAt: string) => ({
  slug,
  title: slug,
  publishedAt,
  tags: [],
  featuredRank: null
})
const slugsByYear = (posts: ReturnType<typeof post>[]) =>
  groupPostsByYear(posts).map(({ year, posts: group }) => [year, group.map(({ slug }) => slug)])

it("groups the posts by year and keeps their order", () => {
  const posts = [
    post("d", "2026-12-01T09:00:00+00:00"),
    post("c", "2026-02-01T09:00:00+00:00"),
    post("b", "2024-05-01T09:00:00+00:00"),
    post("a", "2020-05-01T09:00:00+00:00")
  ]

  expect(slugsByYear(posts)).toEqual([
    ["2026", ["d", "c"]],
    ["2024", ["b"]],
    ["2020", ["a"]]
  ])
})

it("puts a post near New Year in the year its shown date has", () => {
  // Midnight in Istanbul is 21:00 UTC.
  const after = post("after", "2025-12-31T21:00:00+00:00")
  const before = post("before", "2025-12-31T20:59:59+00:00")

  expect(slugsByYear([after, before])).toEqual([
    ["2026", ["after"]],
    ["2025", ["before"]]
  ])
  expect(formatPostDate(after.publishedAt, "en")).toBe("Jan 1, 2026")
  expect(formatPostDate(before.publishedAt, "en")).toBe("Dec 31, 2025")
})

it("returns no years without posts", () => {
  expect(groupPostsByYear([])).toEqual([])
})
