import { getRouteApi, Link } from "@tanstack/react-router"

import { getLangParam } from "@/helpers/localized-url"

import { scrollingNavLinkClass } from "@/components/shared/scrolling-nav.styles"
import { ScrollingNav } from "@/components/shared/ScrollingNav"
import { BOOKMARK_GROUPS } from "@/features/bookmarks/constants/bookmarks.constants"
import * as m from "@/paraglide/messages.js"

const route = getRouteApi("/{-$lang}/bookmarks")

const OPTIONS = [
  { category: undefined, label: m.bookmarks_all, count: undefined },
  ...BOOKMARK_GROUPS.map(({ category, label, bookmarks }) => ({
    category,
    label,
    count: bookmarks.length
  }))
]

/** Links that narrow the page to one kind of bookmark through `?category=`. */
export function BookmarkFilter() {
  const { category: selected } = route.useSearch()

  return (
    // The side margins line the first label up with the text above.
    <ScrollingNav label={m.bookmarks_filter_label()} className="-mx-1 -mb-2">
      {OPTIONS.map(({ category, label, count }) => (
        <li key={category ?? "all"}>
          <Link
            to="/{-$lang}/bookmarks"
            params={{ lang: getLangParam() }}
            search={{ category }}
            activeOptions={{ exact: true }}
            aria-current={category === selected ? "page" : undefined}
            resetScroll={false}
            className={scrollingNavLinkClass}
          >
            {label()}
            {count !== undefined && (
              <>
                {" "}
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {count}
                </span>
              </>
            )}
          </Link>
        </li>
      ))}
    </ScrollingNav>
  )
}
