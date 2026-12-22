import { BOOK_GENRES } from "@/features/books/constants/book-genres.constants"
import { BOOK_SHELVES } from "@/features/books/constants/book-shelves.constants"
import { toSearchText } from "@/features/books/helpers/to-search-text"
import type { Book } from "@/features/books/schemas/book.schema"

type BookFilter = {
  /** The id of a shelf or a genre. An unknown one is ignored. */
  genre?: string
  /** Words that must all be in the title or the authors. */
  query?: string
}

/** The shelf with this id, or else the genre. Neither for an unknown id. */
export function findShelfOrGenre(id: string | undefined) {
  const shelf = BOOK_SHELVES.find((item) => item.id === id)
  return { shelf, genre: shelf ? undefined : BOOK_GENRES.find((item) => item.id === id) }
}

export function filterBooks(books: readonly Book[], { genre, query = "" }: BookFilter) {
  const picked = findShelfOrGenre(genre)
  const shelfBookIds = picked.shelf?.sections.flatMap(({ bookIds }) => bookIds)
  const words = toSearchText(query).split(" ")

  return books.filter((book) => {
    if (shelfBookIds && !shelfBookIds.includes(book.id)) return false
    if (picked.genre && picked.genre.id !== book.genre) return false
    const text = toSearchText([book.title, ...book.authors].join(" "))
    return words.every((word) => text.includes(word))
  })
}
