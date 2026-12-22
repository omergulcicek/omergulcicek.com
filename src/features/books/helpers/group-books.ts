import { BOOK_SHELVES } from "@/features/books/constants/book-shelves.constants"
import type { BookSection, BookShelf } from "@/features/books/constants/book-shelves.constants"
import { findShelfOrGenre } from "@/features/books/helpers/filter-books"
import type { Book } from "@/features/books/schemas/book.schema"

type BookPart = { id: string; label: () => string; books: readonly Book[] }
export type BookGroup = BookPart & {
  /** The periods inside one long list. */
  parts?: readonly BookPart[]
}

const splitBySection = (books: readonly Book[], sections: readonly BookSection[]) =>
  sections
    .map(({ id, label, bookIds }) => ({
      id,
      label,
      books: books.filter((book) => bookIds.includes(book.id))
    }))
    .filter((part) => part.books.length > 0)

const toGroup = (books: readonly Book[], { id, label, sections, isOneList }: BookShelf) => {
  const parts = splitBySection(books, sections)
  return {
    id,
    label,
    books: parts.flatMap((part) => part.books),
    parts: isOneList ? parts : undefined
  }
}

/**
 * The books by shelf, or by the sections of the picked shelf. A genre of the old site is one
 * group. Keeps the order of the books and leaves empty groups out.
 */
export function groupBooks(books: readonly Book[], shelfOrGenre?: string): BookGroup[] {
  const { shelf, genre } = findShelfOrGenre(shelfOrGenre)
  if (genre) return books.length > 0 ? [{ ...genre, books }] : []
  if (shelf && !shelf.isOneList) return splitBySection(books, shelf.sections)

  return (shelf ? [shelf] : BOOK_SHELVES)
    .map((item) => toGroup(books, item))
    .filter((group) => group.books.length > 0)
}
