import { getRouteApi } from "@tanstack/react-router"

import { CountedHeading } from "@/components/shared/CountedHeading"
import { PageHeader } from "@/components/shared/PageHeader"
import { BookmarkFilter } from "@/features/bookmarks/components/BookmarkFilter"
import { BookmarkRow } from "@/features/bookmarks/components/BookmarkRow"
import { BOOKMARK_GROUPS } from "@/features/bookmarks/constants/bookmarks.constants"
import * as m from "@/paraglide/messages.js"

const route = getRouteApi("/{-$lang}/bookmarks")

/** The content of the bookmarks page: small pictures beside the names, to be scanned quickly. */
export function AllBookmarks() {
  const { category: selected } = route.useSearch()
  const groups = BOOKMARK_GROUPS.filter(({ category }) => !selected || category === selected)

  return (
    <section aria-labelledby="bookmarks-title" className="flex flex-col gap-12">
      <div className="flex flex-col gap-8">
        <PageHeader
          id="bookmarks-title"
          title={m.bookmarks_title()}
          description={m.bookmarks_description()}
        />
        <BookmarkFilter />
        <p role="status" className="sr-only">
          {m.bookmarks_count({
            count: groups.reduce((total, { bookmarks }) => total + bookmarks.length, 0)
          })}
        </p>
      </div>
      {groups.map(({ category, label, bookmarks }) => (
        <section
          key={category}
          aria-labelledby={`bookmarks-${category}`}
          className="flex flex-col gap-5"
        >
          <CountedHeading
            id={`bookmarks-${category}`}
            title={label()}
            count={m.bookmarks_count({ count: bookmarks.length })}
          />
          <ul className="grid gap-5 sm:grid-cols-2">
            {bookmarks.map((bookmark) => (
              <li key={bookmark.id}>
                <BookmarkRow bookmark={bookmark} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  )
}
