import { Link } from "@tanstack/react-router"

import { getLangParam } from "@/helpers/localized-url"

import { scrollingNavLinkClass } from "@/components/shared/scrolling-nav.styles"
import { ScrollingNav } from "@/components/shared/ScrollingNav"
import type { PostTag } from "@/features/blog/helpers/post-tags"
import type { PostCategory } from "@/features/blog/schemas/post.schema"
import * as m from "@/paraglide/messages.js"

const PAGE_ROUTES = { blog: "/{-$lang}/blog", notes: "/{-$lang}/notes" } as const

type TagFilterProps = {
  category: PostCategory
  tags: readonly PostTag[]
  selected: PostTag | undefined
}

/** Links that narrow a post list to one tag through `?tag=`. */
export function TagFilter({ category, tags, selected }: TagFilterProps) {
  const options = [{ slug: undefined, label: m.blog_filter_all(), count: undefined }, ...tags]

  return (
    // The side margins line the first label up with the text around the row, and the bottom one
    // balances the spaces above and below it.
    <ScrollingNav label={m.blog_filter_label()} className="-mx-1 -mb-2">
      {options.map(({ slug, label, count }) => (
        <li key={slug ?? "all"}>
          <Link
            to={PAGE_ROUTES[category]}
            params={{ lang: getLangParam() }}
            search={{ tag: slug }}
            activeOptions={{ exact: true }}
            // The router does not mark "All" when the tag in the URL is unknown.
            aria-current={slug === selected?.slug ? "page" : undefined}
            resetScroll={false}
            className={scrollingNavLinkClass}
          >
            {label}
            {count === undefined ? null : (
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
