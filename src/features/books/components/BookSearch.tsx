import { useEffect, useState } from "react"

import { getRouteApi, useRouter } from "@tanstack/react-router"
import { SearchIcon } from "lucide-react"

import { Input } from "@/components/ui/input"
import { BOOKS } from "@/features/books/constants/books.constants"
import { countAuthors } from "@/features/books/helpers/count-authors"
import * as m from "@/paraglide/messages.js"

const route = getRouteApi("/{-$lang}/library")

const TOP_AUTHORS = countAuthors(BOOKS, 5)

type BookSearchProps = {
  /** How many books are left, shown at the end of the field. */
  count: number
}

/**
 * Searches the titles and authors through `?q=`. The line above the field holds the fullest names
 * as shortcuts.
 */
export function BookSearch({ count }: BookSearchProps) {
  const { q = "" } = route.useSearch()
  const navigate = route.useNavigate()
  const router = useRouter()
  // The URL follows a moment after each key, too late to hold the text being typed.
  const [text, setText] = useState(q)

  // Back, forward and the site search change the URL without going through the input, which only
  // replaces it.
  useEffect(
    () =>
      router.history.subscribe(({ location, action }) => {
        if (action.type === "REPLACE") return
        const value = router.options.parseSearch(location.search)["q"]
        setText(value === undefined ? "" : String(value))
      }),
    [router]
  )

  const search = (value: string) => {
    setText(value)
    void navigate({
      search: (previous) => ({ ...previous, q: value || undefined }),
      replace: true,
      resetScroll: false
    })
  }

  return (
    <search className="flex flex-col gap-2">
      <ul
        aria-label={m.library_authors_label()}
        className="-mx-1 no-scrollbar flex scroll-fade-x gap-x-4 overflow-x-auto px-1 text-sm whitespace-nowrap text-muted-foreground scroll-fade-8"
      >
        {TOP_AUTHORS.map(({ name, count: bookCount }) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={text === name}
              onClick={() => search(text === name ? "" : name)}
              className="rounded-sm py-1 transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-pressed:text-foreground"
            >
              <span lang="tr">{name}</span>{" "}
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {bookCount}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="relative">
        <SearchIcon
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          value={text}
          onChange={(event) => search(event.target.value)}
          aria-label={m.library_search_label()}
          placeholder={m.library_search_label()}
          autoComplete="off"
          spellCheck={false}
          // 16px keeps iOS from zooming in on the field.
          className="h-10 pr-20 pl-9 text-base text-ellipsis sm:text-sm"
        />
        {/* The status of the page announces it. */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 font-mono text-xs text-muted-foreground tabular-nums"
        >
          {m.library_book_count({ count })}
        </span>
      </div>
    </search>
  )
}
