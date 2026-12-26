import { expect, it } from "vitest"

import { getPostSeries } from "@/features/blog/helpers/get-post-series"

const post = (slug: string, series: string | null, seriesOrder: number | null = null) => ({
  slug,
  title: slug.toUpperCase(),
  series,
  seriesOrder
})

it("lists the posts of the series in order", () => {
  const posts = [post("b", "virastack", 2), post("x", null), post("a", "virastack", 1)]

  expect(getPostSeries(posts, "b")).toEqual({
    name: "virastack",
    posts: [
      { slug: "a", title: "A" },
      { slug: "b", title: "B" }
    ]
  })
})

it("starts a yearly series with the latest", () => {
  const posts = [post("2024", "yillik-degerlendirme", 1), post("2025", "yillik-degerlendirme", 2)]

  expect(getPostSeries(posts, "2024")?.posts.map(({ slug }) => slug)).toEqual(["2025", "2024"])
})

it("is empty for a post on its own", () => {
  expect(getPostSeries([post("a", "virastack", 1)], "a")).toBeNull()
  expect(getPostSeries([post("a", null)], "a")).toBeNull()
})
