import { getRouteApi } from "@tanstack/react-router"

import { PageHeader } from "@/components/shared/PageHeader"
import { BookGroup } from "@/features/books/components/BookGroup"
import { BookSearch } from "@/features/books/components/BookSearch"
import { NotedBooks } from "@/features/books/components/NotedBooks"
import { ShelfFilter } from "@/features/books/components/ShelfFilter"
import { BOOKS } from "@/features/books/constants/books.constants"
import { filterBooks, findShelfOrGenre } from "@/features/books/helpers/filter-books"
import { groupBooks } from "@/features/books/helpers/group-books"
import * as m from "@/paraglide/messages.js"

const route = getRouteApi("/{-$lang}/library")

/** The content of the library page: low shelves with every book, the search, the books with a note, then the list. */
export function Library() {
  const { genre, q: query = "" } = route.useSearch()
  const books = filterBooks(BOOKS, { genre, query })
  const picked = findShelfOrGenre(genre)
  const isFiltered = query.trim() !== "" || Boolean(picked.shelf ?? picked.genre)

  return (
    <>
      <section aria-labelledby="library-title" className="flex flex-col gap-6">
        <PageHeader
          id="library-title"
          title={m.library_title()}
          description={m.library_description()}
        />
        <div className="flex flex-col gap-3">
          <ShelfFilter litBooks={books} />
          <BookSearch count={books.length} />
          <p role="status" className="sr-only">
            {m.library_book_count({ count: books.length })}
          </p>
        </div>
        {books.length === 0 && (
          <p className="text-balance text-muted-foreground">{m.library_empty({ query })}</p>
        )}
        {!isFiltered && <NotedBooks />}
      </section>
      {groupBooks(books, genre).map(({ id, label, books: groupedBooks, parts }) => (
        <BookGroup
          key={id}
          id={id}
          title={label()}
          books={groupedBooks}
          parts={parts}
          isPreview={!isFiltered}
        />
      ))}
    </>
  )
}
