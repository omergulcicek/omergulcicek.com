import { Link } from "@tanstack/react-router"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"
import { cn } from "cn"

import type { PostDetail } from "@/features/blog/schemas/post.schema"
import * as m from "@/paraglide/messages.js"
import { baseLocale, getLocale } from "@/paraglide/runtime.js"

const ARROW_CLASS =
  "size-3.5 transition-transform duration-150 ease-out motion-reduce:transition-none"

/** Links to the older post on the left and the newer one on the right. */
export function PostNeighbors({ post }: { post: PostDetail }) {
  const { category, locale, previous, next } = post
  if (!previous && !next) return null

  const sides = [
    { neighbor: previous, label: m.post_previous(), isNext: false },
    { neighbor: next, label: m.post_next(), isNext: true }
  ]

  return (
    <nav aria-label={m.post_neighbors()} className="grid gap-6 border-t pt-6 sm:grid-cols-2">
      {sides.map(
        ({ neighbor, label, isNext }) =>
          neighbor && (
            <Link
              key={label}
              to={category === "blog" ? "/{-$lang}/blog/$slug" : "/{-$lang}/notes/$slug"}
              params={{ lang: locale === baseLocale ? undefined : locale, slug: neighbor.slug }}
              // A page in the other language needs a full load.
              reloadDocument={locale !== getLocale()}
              className={cn(
                "group flex flex-col gap-1 rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                isNext && "items-end text-right sm:col-start-2"
              )}
            >
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                {!isNext && (
                  <ArrowLeftIcon
                    aria-hidden
                    className={cn(ARROW_CLASS, "group-hover:-translate-x-0.5")}
                  />
                )}
                {label}
                {isNext && (
                  <ArrowRightIcon
                    aria-hidden
                    className={cn(ARROW_CLASS, "group-hover:translate-x-0.5")}
                  />
                )}
              </span>
              <span
                lang={locale}
                className="text-balance text-foreground/90 transition-colors duration-150 ease-out group-hover:text-foreground"
              >
                {neighbor.title}
              </span>
            </Link>
          )
      )}
    </nav>
  )
}
