import { Link } from "@tanstack/react-router"

import { BOOKS } from "@/features/books/constants/books.constants"
import { NOTED_BOOKS } from "@/features/books/constants/noted-books.constants"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

/** The books with a note, with larger covers than the list below. The notes are in Turkish. */
export function NotedBooks() {
  const locale = getLocale()

  return (
    <section aria-labelledby="noted-books" className="mt-4 flex flex-col gap-4">
      <h2 id="noted-books" className="font-medium text-balance">
        {m.library_notes_title()}
      </h2>
      <ul className="grid gap-x-4 gap-y-6 min-[22rem]:grid-cols-2 sm:grid-cols-4">
        {NOTED_BOOKS.map(({ bookId, noteSlug, score, isFavorite }) => {
          const book = BOOKS.find(({ id }) => id === bookId)
          if (!book) return null

          return (
            <li key={bookId}>
              <Link
                to="/{-$lang}/notes/$slug"
                params={{ lang: undefined, slug: noteSlug }}
                // A page in the other language needs a full load.
                reloadDocument={locale !== "tr"}
                className="group flex items-center gap-3 rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <img
                  src={`/media/books/large/${bookId}.webp`}
                  alt=""
                  width={64}
                  height={96}
                  className="h-24 w-16 shrink-0 rounded-sm bg-card outline -outline-offset-1 outline-foreground/10"
                />
                <span className="flex min-w-0 flex-col gap-1">
                  <span
                    lang="tr"
                    className="text-sm leading-snug text-balance text-foreground/90 transition-colors duration-150 ease-out group-hover:text-foreground"
                  >
                    {book.title}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {m.library_score({ score: score.toLocaleString(locale) })}
                    {isFavorite && `, ${m.library_favorite()}`}
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
