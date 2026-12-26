import { Link } from "@tanstack/react-router"

import { SectionHeader } from "@/components/shared/SectionHeader"
import { SERIES } from "@/features/blog/constants/series.constants"
import type { PostDetail } from "@/features/blog/schemas/post.schema"
import * as m from "@/paraglide/messages.js"
import { baseLocale, getLocale } from "@/paraglide/runtime.js"

const HEADING_ID = "post-series"

type PostSeriesListProps = {
  post: PostDetail
  series: NonNullable<PostDetail["series"]>
}

/** Every post of the series in order, with the current one marked. */
export function PostSeriesList({ post, series }: PostSeriesListProps) {
  return (
    <section aria-labelledby={HEADING_ID} className="flex flex-col gap-3">
      <SectionHeader
        id={HEADING_ID}
        title={m.post_series({ series: SERIES[series.name]?.label[getLocale()] ?? series.name })}
      />
      <ol lang={post.locale} className="flex flex-col">
        {series.posts.map(({ slug, title }, index) => (
          <li key={slug} className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-baseline">
            <span aria-hidden className="font-mono text-mono-sm text-muted-foreground tabular-nums">
              {index + 1}
            </span>
            {slug === post.slug ? (
              <span aria-current="page" className="py-1.5 text-balance">
                {title}
                <span lang={getLocale()} className="ml-2 text-sm text-muted-foreground">
                  {m.post_series_current()}
                </span>
              </span>
            ) : (
              <Link
                to={post.category === "blog" ? "/{-$lang}/blog/$slug" : "/{-$lang}/notes/$slug"}
                params={{ lang: post.locale === baseLocale ? undefined : post.locale, slug }}
                // A page in the other language needs a full load.
                reloadDocument={post.locale !== getLocale()}
                className="rounded-sm py-1.5 text-balance text-muted-foreground transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                {title}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
