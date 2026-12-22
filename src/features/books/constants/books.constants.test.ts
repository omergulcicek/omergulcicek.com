import { existsSync, readdirSync } from "node:fs"

import { describe, expect, it } from "vitest"

import { BOOK_GENRES } from "@/features/books/constants/book-genres.constants"
import { BOOKS } from "@/features/books/constants/books.constants"
import { NOTED_BOOKS } from "@/features/books/constants/noted-books.constants"
import { booksSchema } from "@/features/books/schemas/book.schema"

const COVERS = "public/media/books"
const listFiles = (folder: string) => readdirSync(folder).filter((file) => file.endsWith(".webp"))

describe("book data", () => {
  it("is valid and has no id twice", () => {
    expect(booksSchema.parse(BOOKS)).toHaveLength(222)
    expect(new Set(BOOKS.map(({ id }) => id)).size).toBe(BOOKS.length)
  })

  it("gives every book a known genre", () => {
    const genres = BOOK_GENRES.map(({ id }) => id)

    expect(new Set(genres).size).toBe(genres.length)
    expect(BOOKS.filter(({ genre }) => !genres.includes(genre))).toEqual([])
  })

  it("has a cover file for every cover and no unused one", () => {
    const covers = BOOKS.filter(({ hasCover }) => hasCover).map(({ id }) => `${id}.webp`)

    expect(listFiles(COVERS).sort()).toEqual(covers.sort())
  })

  it("links every noted book to a book and a note", () => {
    for (const { bookId, noteSlug } of NOTED_BOOKS) {
      expect(BOOKS.some(({ id }) => id === bookId)).toBe(true)
      expect(existsSync(`content/notes/tr/${noteSlug}.mdx`)).toBe(true)
    }
  })
})
