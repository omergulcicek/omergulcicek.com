import { BOOK_ORDER } from "@/features/books/constants/book-order.constants"
import bookData from "@/features/books/constants/books.json"
import type { Book } from "@/features/books/schemas/book.schema"

const places = new Map<string, number>(
  Object.values(BOOK_ORDER)
    .flat()
    .map((id, index) => [id, index])
)
const getPlace = ({ id }: Book) => places.get(id) ?? places.size

/** In the order of the shelves. Checked against `booksSchema` in the tests, not at runtime. */
export const BOOKS: readonly Book[] = [...bookData].sort((a, b) => getPlace(a) - getPlace(b))
