import { Link } from "@tanstack/react-router"
import { ArrowLeftIcon } from "lucide-react"

import { getLangParam } from "@/helpers/localized-url"

import { formatPostDate } from "@/features/blog/helpers/format-post-date"
import { countTags } from "@/features/blog/helpers/post-tags"
import type { PostDetail } from "@/features/blog/schemas/post.schema"
import * as m from "@/paraglide/messages.js"
import { getLocale, localizeHref } from "@/paraglide/runtime.js"

const linkClass =
  "rounded-sm transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"

/** The way back to the list, the title and one line about the post: when, how long, on what, and its other language. */
export function PostHeader({ post }: { post: PostDetail }) {
  const locale = getLocale()
  const otherLocale = post.locale === "tr" ? "en" : "tr"

  return (
    <header className="flex flex-col gap-3">
      <Link
        to={post.category === "blog" ? "/{-$lang}/blog" : "/{-$lang}/notes"}
        params={{ lang: getLangParam() }}
        className={`${linkClass} group/back mb-3 inline-flex items-center gap-1.5 self-start text-sm text-muted-foreground`}
      >
        <ArrowLeftIcon
          aria-hidden
          className="size-3.5 transition-transform duration-150 ease-out group-hover/back:-translate-x-0.5 motion-reduce:transition-none"
        />
        {post.category === "blog" ? m.post_back_blog() : m.post_back_notes()}
      </Link>
      <h1
        lang={post.locale}
        className="text-[1.75rem] leading-tight font-medium tracking-tighter text-balance sm:text-3xl sm:leading-tight"
      >
        {post.title}
      </h1>
      <ul className="post-meta flex flex-wrap items-baseline gap-y-1 text-sm text-muted-foreground">
        <li className="font-mono text-mono-sm">
          {post.publishedAt ? (
            <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt, locale)}</time>
          ) : (
            <span className="text-brand">{m.draft_label()}</span>
          )}
        </li>
        <li className="font-mono text-mono-sm">
          {m.post_reading_time({ minutes: post.readingMinutes })}
        </li>
        {countTags([post], locale).map(({ slug, label }) => (
          <li key={slug}>
            <Link
              to={post.category === "blog" ? "/{-$lang}/blog" : "/{-$lang}/notes"}
              params={{ lang: getLangParam() }}
              search={{ tag: slug }}
              className={linkClass}
            >
              {label}
            </Link>
          </li>
        ))}
        {post.translationSlug ? (
          <li>
            {/* A plain link: the other language needs a full page load. */}
            <a
              href={localizeHref(`/${post.category}/${post.translationSlug}`, {
                locale: otherLocale
              })}
              hrefLang={otherLocale}
              className={`${linkClass} text-foreground`}
            >
              {m.post_read_translation()}
            </a>
          </li>
        ) : null}
      </ul>
    </header>
  )
}
