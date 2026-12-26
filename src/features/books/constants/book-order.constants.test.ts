import { expect, it } from "vitest"

import { BOOK_ORDER } from "@/features/books/constants/book-order.constants"
import { BOOK_SHELVES } from "@/features/books/constants/book-shelves.constants"
import { BOOKS } from "@/features/books/constants/books.constants"

const shelvedIds = BOOK_SHELVES.flatMap(({ sections }) => sections.flatMap((s) => s.bookIds))
const placeOf = (part: string) => {
  const matches = BOOKS.filter(({ id }) => id.includes(part))
  expect(matches).toHaveLength(1)
  return BOOKS.findIndex(({ id }) => id.includes(part))
}
const expectInOrder = (parts: string[]) => {
  const places = parts.map(placeOf)
  expect(places).toEqual([...places].sort((a, b) => a - b))
}

it("puts all 222 books on one place each, in the order of the lists", () => {
  expect(BOOKS).toHaveLength(222)
  expect(new Set(shelvedIds).size).toBe(222)
  expect(shelvedIds).toHaveLength(222)
  expect(new Set(shelvedIds)).toEqual(new Set(BOOKS.map(({ id }) => id)))
  expect(Object.values(BOOK_ORDER).flat()).toEqual(BOOKS.map(({ id }) => id))
  expect(shelvedIds).toEqual(BOOKS.map(({ id }) => id))
})

it("runs from Rome to the Republic", () => {
  const history = BOOK_SHELVES[0]
  expect(history?.id).toBe("history")
  expect(history?.sections.map(({ id }) => id)).toEqual([
    "rome-byzantium",
    "turks-seljuks",
    "ottomans",
    "republic"
  ])
  expect(history?.sections.flatMap(({ bookIds }) => bookIds)).toHaveLength(96)
  expectInOrder([
    "spqr",
    "justinyen",
    "malazgirt",
    "iki-cihan",
    "fetih-ve-kiyamet",
    "yavuz-sultan-selim-401713",
    "kanuni-sultan-suleyman-335517",
    "naima",
    "sultan-ii-mahmud",
    "bir-darbenin",
    "ii-abdulhamid-zamani",
    "kutul-amare-1916",
    "cumhuriyet-1922"
  ])
})

it("goes from the Quran to the thought of today, starting on the right", () => {
  const islam = BOOK_SHELVES.find(({ id }) => id === "islam")

  expect(islam?.startsRight).toBe(true)
  expect(islam?.sections[0]?.bookIds[0]).toBe("hamid-aytac-kuran-i-kerim")
  expectInOrder([
    "hamid-aytac",
    "kuran-meali",
    "riyazus",
    "en-guzel-isimler",
    "cole-inen-nur",
    "elmunkiz",
    "futuhul-gayb",
    "mesnevi",
    "yitik-cennet"
  ])
})
