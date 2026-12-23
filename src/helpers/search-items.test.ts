import { describe, expect, it } from "vitest"

import { buildSearchIndex, searchItems } from "@/helpers/search-items"

const index = buildSearchIndex([
  {
    id: "pages",
    heading: "Sayfalar",
    suggested: true,
    items: [{ id: "library", label: "Kitaplık", href: "/library" }]
  },
  {
    id: "books",
    heading: "Kitaplar",
    items: [
      { id: "b1", label: "Osmanlı", detail: "Halil İnalcık", href: "/1" },
      { id: "b2", label: "Fâtih Sultan Mehmed", detail: "Halil İnalcık", href: "/2" },
      { id: "b3", label: "Büyük Fatih", keywords: ["kitap"], href: "/3" }
    ]
  }
])
const find = (query: string, limit = 8) =>
  searchItems(index, query, limit).map(({ id, items, total }) => [
    id,
    items.map((item) => item.id),
    total
  ])

describe("searchItems", () => {
  it("lists only the suggested groups before anything is typed", () => {
    expect(find(" ")).toEqual([["pages", ["library"], 1]])
  })

  it("finds words without their accents and case, in any text of an item", () => {
    expect(find("FATİH")).toEqual([["books", ["b2", "b3"], 2]])
    expect(find("inalcik osmanli")).toEqual([["books", ["b1"], 1]])
  })

  it("keeps the order of the groups, whichever has the better match", () => {
    const groups = buildSearchIndex([
      { id: "posts", heading: "Blog", items: [{ id: "p", label: "Yeni Next.js", href: "/p" }] },
      { id: "uses", heading: "Kullandıklarım", items: [{ id: "u", label: "Next", href: "/u" }] }
    ])
    expect(searchItems(groups, "next", 8).map(({ id }) => id)).toEqual(["posts", "uses"])
  })

  it("cuts a long group but keeps its total", () => {
    expect(find("halil", 1)).toEqual([["books", ["b1"], 2]])
  })

  it("finds nothing for a query without letters or digits", () => {
    expect(find("?!")).toEqual([])
  })
})
