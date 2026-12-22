import type { Book } from "@/features/books/schemas/book.schema"

/** The authors with the most books, most first. */
export function countAuthors(books: readonly Book[], limit: number) {
  const counts = new Map<string, number>()
  for (const author of books.flatMap((book) => book.authors)) {
    counts.set(author, (counts.get(author) ?? 0) + 1)
  }

  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "tr"))
    .slice(0, limit)
}
