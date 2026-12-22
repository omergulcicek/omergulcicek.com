import { describe, expect, it } from "vitest"

import { filterBooks } from "@/features/books/helpers/filter-books"
import { groupBooks } from "@/features/books/helpers/group-books"

const makeBook = (id: string, title: string, author: string, genre: string) => ({
  id,
  title,
  authors: [author],
  genre,
  url: null,
  hasCover: false,
  color: "#000000"
})

const books = [
  makeBook("fatih-sultan-mehmed-717193", "Fâtih Sultan Mehmed", "İlber Ortaylı", "ottoman-history"),
  makeBook(
    "fetih-ve-kiyamet-1453-595100",
    "Fetih ve Kıyamet 1453",
    "Feridun M. Emecen",
    "ottoman-history"
  ),
  makeBook("kuranin-ozu-cevahirulkuran-687779", "Kur'an'ın Özü", "İmam Gazali", "sufism"),
  makeBook("islam-dusuncesi-551964", "İslâm Düşüncesi", "Muhammed İkbal", "islamic-thought"),
  makeBook("spqr-antik-roma-tarihi-449296", "SPQR", "Mary Beard", "rome")
]
const titles = (filter: Parameters<typeof filterBooks>[1]) =>
  filterBooks(books, filter).map(({ title }) => title)

describe("filterBooks", () => {
  it.each([
    ["fatih", "Fâtih Sultan Mehmed"],
    ["ORTAYLI fatih", "Fâtih Sultan Mehmed"],
    ["kiyamet", "Fetih ve Kıyamet 1453"],
    ["1453", "Fetih ve Kıyamet 1453"],
    ["kuranin", "Kur'an'ın Özü"],
    ["islam", "İslâm Düşüncesi"]
  ])("finds %s without its accents and case", (query, title) => {
    expect(titles({ query })).toEqual([title])
  })

  it("filters by a shelf, by a genre of the old site and by both a shelf and words", () => {
    expect(titles({ genre: "islam" })).toEqual(["Kur'an'ın Özü", "İslâm Düşüncesi"])
    expect(titles({ genre: "sufism" })).toEqual(["Kur'an'ın Özü"])
    expect(titles({ genre: "islam", query: "ikbal" })).toEqual(["İslâm Düşüncesi"])
  })

  it("ignores an unknown genre and an empty query", () => {
    expect(titles({ genre: "unknown", query: "  " })).toHaveLength(books.length)
  })
})

describe("groupBooks", () => {
  const groupIds = (genre?: string) =>
    groupBooks(filterBooks(books, { genre }), genre).map(({ id }) => id)

  it("groups by shelf, by section inside a picked shelf, and keeps a genre in one group", () => {
    expect(groupIds()).toEqual(["history", "islam"])
    expect(groupIds("islam")).toEqual(["islam-masters", "islam-today"])
    expect(groupIds("history")).toEqual(["history"])
    expect(groupIds("sufism")).toEqual(["sufism"])
  })
})
