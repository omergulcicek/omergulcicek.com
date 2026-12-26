import type { ReactNode } from "react"

import { Link } from "@tanstack/react-router"
import { PencilIcon } from "lucide-react"
import { cn } from "cn"

import { PostThumbnail } from "@/features/blog/components/PostThumbnail"
import { AVATAR_THUMBNAILS } from "@/features/blog/constants/avatar-thumbnails.constants"
import { formatPostDate } from "@/features/blog/helpers/format-post-date"
import type { Post, PostCategory } from "@/features/blog/schemas/post.schema"
import * as m from "@/paraglide/messages.js"
import { baseLocale, getLocale } from "@/paraglide/runtime.js"

type PostListProps = {
  posts: Post[]
  category?: PostCategory
  /** Drawings by slug. A post without one keeps the plain row. */
  thumbnails?: Partial<Record<string, ReactNode>>
}

export function PostList({ posts, category = "blog", thumbnails }: PostListProps) {
  const locale = getLocale()
  // Notes only exist in Turkish: their links have no prefix and their texts are marked as Turkish.
  const textLang = category === "notes" && locale !== "tr" ? "tr" : undefined
  const urlLocale = textLang ?? locale

  return (
    <ul className="mt-3">
      {posts.map(({ slug, title, summary, publishedAt, isDraft }) => {
        const avatar = AVATAR_THUMBNAILS[slug]
        const thumbnail =
          thumbnails?.[slug] ??
          (isDraft && (
            <PencilIcon x={11} y={11} width={22} height={22} className="text-muted-foreground" />
          ))

        return (
          <li key={slug}>
            <Link
              to={category === "blog" ? "/{-$lang}/blog/$slug" : "/{-$lang}/notes/$slug"}
              params={{ lang: urlLocale === baseLocale ? undefined : urlLocale, slug }}
              // A page in the other language needs a full load.
              reloadDocument={urlLocale !== locale}
              className={cn(
                "group grid gap-x-6 gap-y-1 rounded-sm py-3 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline",
                (avatar ?? thumbnail) && "relative min-h-18 pl-16"
              )}
            >
              {avatar ? (
                <span aria-hidden className="post-thumbnail absolute top-3 left-0 size-12">
                  {avatar}
                </span>
              ) : thumbnail ? (
                <PostThumbnail className="absolute top-3 left-0">{thumbnail}</PostThumbnail>
              ) : null}
              <span
                lang={textLang}
                className="text-balance text-foreground/90 transition-colors duration-150 ease-out group-hover:text-foreground"
              >
                {title}
              </span>
              {summary ? (
                <span
                  lang={textLang}
                  className="line-clamp-2 text-sm text-balance text-muted-foreground sm:line-clamp-1"
                >
                  {summary}
                </span>
              ) : null}
              {isDraft ? (
                <span className="font-mono text-mono-sm text-muted-foreground sm:col-start-2 sm:row-start-1">
                  {m.draft_label()}
                </span>
              ) : (
                <time
                  dateTime={publishedAt}
                  className="font-mono text-mono-sm text-muted-foreground sm:col-start-2 sm:row-start-1"
                >
                  {formatPostDate(publishedAt, locale)}
                </time>
              )}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
