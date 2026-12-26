import { useState } from "react"

import { CountedHeading } from "@/components/shared/CountedHeading"
import { buttonVariants } from "@/components/ui/button"
import { BookRow } from "@/features/books/components/BookRow"
import type { BookGroup as Group } from "@/features/books/helpers/group-books"
import type { Book } from "@/features/books/schemas/book.schema"
import * as m from "@/paraglide/messages.js"

/** Four lines of two books. */
const PREVIEW_COUNT = 8

type BookGroupProps = {
  id: string
  title: string
  books: readonly Book[]
  parts?: Group["parts"]
  /** Starts with the first few books and a button for the rest. */
  isPreview: boolean
}

export function BookGroup({ id, title, books, parts, isPreview }: BookGroupProps) {
  const [isOpen, setIsOpen] = useState(false)
  const isCut = isPreview && !isOpen && books.length > PREVIEW_COUNT
  const visible = isCut ? books.slice(0, PREVIEW_COUNT) : books
  const listId = `books-${id}-list`
  // A few books need no labels between them.
  const isLabeled = !isCut && parts !== undefined && books.length > PREVIEW_COUNT

  // The button leaves the page, so the focus moves on to the first book it reveals.
  const showAll = () => {
    setIsOpen(true)
    requestAnimationFrame(() => {
      document
        .querySelectorAll(`#${listId} li`)
        [PREVIEW_COUNT]?.querySelector("a")
        ?.focus({ preventScroll: true })
    })
  }

  return (
    <section aria-labelledby={`books-${id}`} className="flex flex-col gap-4">
      <CountedHeading
        id={`books-${id}`}
        title={title}
        count={m.library_book_count({ count: books.length })}
      />
      <div id={listId} className="flex flex-col gap-6">
        {isLabeled ? (
          parts.map((part) => (
            <div key={part.id} className="flex flex-col gap-3">
              <h3 className="text-sm text-muted-foreground">{part.label()}</h3>
              <BookList books={part.books} />
            </div>
          ))
        ) : (
          <BookList books={visible} />
        )}
      </div>
      {isCut && (
        <button
          type="button"
          onClick={showAll}
          className={buttonVariants({ variant: "secondary", size: "sm", className: "self-start" })}
        >
          {m.library_show_all({ count: books.length })}
        </button>
      )}
    </section>
  )
}

function BookList({ books }: { books: readonly Book[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {books.map((book) => (
        <li key={book.id}>
          <BookRow book={book} />
        </li>
      ))}
    </ul>
  )
}
