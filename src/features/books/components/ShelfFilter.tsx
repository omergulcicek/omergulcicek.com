import { useState } from "react"
import type { PointerEvent } from "react"

import { getRouteApi, Link } from "@tanstack/react-router"
import { cn } from "cn"

import { getLangParam } from "@/helpers/localized-url"

import { BOOK_SHELVES } from "@/features/books/constants/book-shelves.constants"
import type { BookShelf } from "@/features/books/constants/book-shelves.constants"
import { BOOKS } from "@/features/books/constants/books.constants"
import { filterBooks, findShelfOrGenre } from "@/features/books/helpers/filter-books"
import { getSpineSize } from "@/features/books/helpers/spine-size"
import type { Book } from "@/features/books/schemas/book.schema"
import * as m from "@/paraglide/messages.js"

const route = getRouteApi("/{-$lang}/library")

const ROWS = [0, 1, 2].map((row) =>
  BOOK_SHELVES.filter((shelf) => shelf.row === row).map((shelf) => ({
    shelf,
    books: filterBooks(BOOKS, { genre: shelf.id })
  }))
)

type ShelfFilterProps = {
  litBooks: readonly Book[]
}

type PointedBook = {
  book: Book
  /** The middle of its spine, in percent of the width of the shelves. */
  x: number
  /** The top of its shelf, in pixels from the top of the shelves. */
  y: number
}

/** Every book as a spine in the color of its cover. A shelf is a link that filters the list below. */
export function ShelfFilter({ litBooks }: ShelfFilterProps) {
  const { genre } = route.useSearch()
  const [pointed, setPointed] = useState<PointedBook>()

  const picked = findShelfOrGenre(genre)
  const litIds = new Set(litBooks.map(({ id }) => id))

  const onPointerOver = ({ target, currentTarget, pointerType }: PointerEvent) => {
    if (pointerType !== "mouse" || !(target instanceof HTMLElement)) return
    // Between two shelves the last book stays, so its name does not flicker.
    const id = target.dataset.book
    const book = BOOKS.find((item) => item.id === id)
    if (!book) return

    const shelves = currentTarget.getBoundingClientRect()
    const spine = target.getBoundingClientRect()
    setPointed({
      book,
      x: ((spine.left + spine.width / 2 - shelves.left) / shelves.width) * 100,
      y: spine.top - shelves.top
    })
  }

  return (
    <nav
      aria-label={m.library_filter_label()}
      onPointerOver={onPointerOver}
      onPointerLeave={() => setPointed(undefined)}
      className="relative flex flex-col gap-3"
    >
      {ROWS.map((row) => (
        <ul key={row[0]?.shelf.id} className="flex flex-wrap gap-3 sm:gap-4">
          {row.map(({ shelf, books }) => (
            // As wide as its share of the books on the line, and at least as its label.
            <li key={shelf.id} className="basis-0" style={{ flexGrow: books.length }}>
              <ShelfLink
                shelf={shelf}
                books={books}
                litIds={litIds}
                isSelected={
                  shelf === picked.shelf ||
                  // A genre of the old site marks its shelf when all of it stands there.
                  (picked.genre !== undefined &&
                    filterBooks(BOOKS, { genre: picked.genre.id }).every((book) =>
                      books.includes(book)
                    ))
                }
              />
            </li>
          ))}
        </ul>
      ))}
      {pointed && <BookPreview {...pointed} />}
    </nav>
  )
}

/** The cover and name of the pointed book, right above its spine where the eye already is. */
function BookPreview({ book, x, y }: PointedBook) {
  return (
    <div
      aria-hidden
      data-slot="book-preview"
      className="pointer-events-none absolute z-10 flex w-max max-w-72 items-center gap-3 rounded-lg bg-popover p-2 pr-3.5 text-popover-foreground shadow-lg ring-1 ring-foreground/10"
      // Shifted by its place on the shelf, so it never leaves the page at either end.
      style={{ left: `${x}%`, top: y - 18, translate: `-${x}% -100%` }}
    >
      {book.hasCover && (
        <img
          key={book.id}
          src={`/media/books/${book.id}.webp`}
          alt=""
          width={40}
          height={60}
          className="h-15 w-10 shrink-0 rounded-xs"
          style={{ backgroundColor: book.color }}
        />
      )}
      <span lang="tr" className="flex min-w-0 flex-col gap-0.5">
        <span className="line-clamp-2 text-sm leading-snug font-medium text-balance">
          {book.title}
        </span>
        <span className="line-clamp-1 text-xs text-muted-foreground">
          {book.authors.join(", ")}
        </span>
      </span>
    </div>
  )
}

type ShelfLinkProps = {
  shelf: BookShelf
  books: readonly Book[]
  litIds: ReadonlySet<string>
  isSelected: boolean
}

function ShelfLink({ shelf, books, litIds, isSelected }: ShelfLinkProps) {
  return (
    <Link
      to="/{-$lang}/library"
      params={{ lang: getLangParam() }}
      // The selected shelf links back to all of them.
      search={({ q }) => ({ q, genre: isSelected ? undefined : shelf.id })}
      aria-current={isSelected ? "page" : undefined}
      resetScroll={false}
      className="group block rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      {/* In a row that starts on the right, the first book of the list is the last on the screen. */}
      <span aria-hidden dir={shelf.startsRight ? "rtl" : undefined} className="book-shelf">
        {books.map(({ id, color }) => {
          const { grow, height } = getSpineSize(id)
          return (
            <span
              key={id}
              data-book={id}
              data-lit={litIds.has(id)}
              className="book-spine"
              style={{
                "--spine": color,
                "--tall": `${height}%`,
                flexGrow: grow
              }}
            />
          )
        })}
      </span>
      <span
        className={cn(
          "relative mt-1.5 inline-block max-w-full pb-0.5 text-xs whitespace-nowrap text-muted-foreground transition-colors duration-150 ease-out group-hover:text-foreground sm:text-[0.8125rem]",
          isSelected && "text-foreground after:dashed-underline"
        )}
      >
        {shelf.label()}{" "}
        <span className="font-mono text-xs text-muted-foreground tabular-nums">{books.length}</span>
      </span>
    </Link>
  )
}
