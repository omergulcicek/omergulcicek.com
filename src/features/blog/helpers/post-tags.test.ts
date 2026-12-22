import { describe, expect, it } from "vitest"

import { groupPostsByYear } from "@/features/blog/helpers/group-posts-by-year"
import { countTags, filterPostsByTag, pickFilterTags } from "@/features/blog/helpers/post-tags"

const tag = (slug: string, count: number) => ({ slug, label: slug, count })
const slugs = (tags: { slug: string }[]) => tags.map(({ slug }) => slug)

describe("countTags", () => {
  it("sorts by count, then alphabetically whatever the post order", () => {
    const posts = [{ tags: ["React", "CSS"] }, { tags: ["CSS"] }, { tags: ["Araç"] }]
    const expected = [
      { slug: "css", label: "CSS", count: 2 },
      { slug: "arac", label: "Araç", count: 1 },
      { slug: "react", label: "React", count: 1 }
    ]

    expect(countTags(posts, "tr")).toEqual(expected)
    expect(countTags([...posts].reverse(), "tr")).toEqual(expected)
  })

  it.each([
    ["tr", ["film-ve-dizi", "next-js", "yapay-zeka"]],
    ["en", ["ai", "film-tv", "next-js"]]
  ] as const)("keeps the old site's slugs in %s", (locale, expected) => {
    const posts = [{ tags: ["Yapay Zekâ", "Next.js", "Film ve Dizi"] }]

    expect(slugs(countTags(posts, locale))).toEqual(expected)
  })
})

describe("pickFilterTags", () => {
  const rare = tag("rare", 1)
  const tags = [9, 8, 7, 6, 5, 4, 3, 2].map((count) => tag(`t${count}`, count)).concat(rare)
  const top = ["t9", "t8", "t7", "t6", "t5", "t4", "t3"]

  it("offers the seven most used tags", () => {
    expect(slugs(pickFilterTags(tags, 80, undefined))).toEqual(top)
    expect(slugs(pickFilterTags(tags, 80, tags[2]))).toEqual(top)
  })

  it("leaves out tags on a single post", () => {
    expect(slugs(pickFilterTags([tag("css", 2), rare], 80, undefined))).toEqual(["css"])
  })

  it("adds a selected tag it would not offer at the end", () => {
    expect(slugs(pickFilterTags(tags, 80, rare))).toEqual([...top, "rare"])
  })

  it("offers nothing on a short list but keeps the selected tag", () => {
    expect(pickFilterTags(tags, 20, undefined)).toEqual([])
    expect(pickFilterTags(tags, 20, rare)).toEqual([rare])
  })
})

describe("filterPostsByTag", () => {
  const post = (slug: string, year: number, tags: string[]) => ({
    slug,
    title: slug,
    tags,
    publishedAt: `${year}-06-01T09:00:00+00:00`,
    featuredRank: null
  })
  const posts = [
    post("d", 2026, ["Yapay Zekâ"]),
    post("c", 2026, ["CSS"]),
    post("b", 2025, ["CSS"]),
    post("a", 2024, ["React", "Yapay Zekâ"])
  ]

  it("keeps the matching posts and drops the years left empty", () => {
    const years = groupPostsByYear(filterPostsByTag(posts, tag("yapay-zeka", 2), "tr"))

    expect(years.map((group) => [group.year, slugs(group.posts)])).toEqual([
      ["2026", ["d"]],
      ["2024", ["a"]]
    ])
  })

  it("matches the English slug in English", () => {
    expect(slugs(filterPostsByTag(posts, tag("ai", 2), "en"))).toEqual(["d", "a"])
  })

  it("returns every post without a tag", () => {
    expect(filterPostsByTag(posts, undefined, "tr")).toEqual(posts)
  })
})
