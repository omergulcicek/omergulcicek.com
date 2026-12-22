import { cn } from "cn"

import type { Book } from "@/features/books/schemas/book.schema"
import * as m from "@/paraglide/messages.js"

/** One book: its cover, title and authors. The whole row is the link when the book has one. */
export function BookRow({ book }: { book: Book }) {
  const { id, title, authors, url, hasCover, color } = book

  const content = (
    <>
      {hasCover ? (
        <img
          src={`/media/books/${id}.webp`}
          alt=""
          width={40}
          height={60}
          loading="lazy"
          decoding="async"
          className="h-15 w-10 shrink-0 rounded-xs bg-card outline -outline-offset-1 outline-foreground/10"
        />
      ) : (
        <span
          aria-hidden
          className="h-15 w-10 shrink-0 rounded-xs outline -outline-offset-1 outline-foreground/10"
          style={{ backgroundColor: color }}
        />
      )}
      <span lang="tr" className="flex min-w-0 flex-col gap-0.5">
        <span className="line-clamp-2 text-[0.9375rem] leading-snug text-balance text-foreground/90 transition-colors duration-150 ease-out group-hover:text-foreground">
          {title}
        </span>
        <span className="line-clamp-1 text-sm text-muted-foreground">{authors.join(", ")}</span>
      </span>
    </>
  )

  const className = "flex min-h-15 items-center gap-3.5"
  if (!url) return <div className={className}>{content}</div>

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className={cn(
        className,
        "group rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      )}
    >
      {content}
      <span className="sr-only">({m.projects_opens_new_tab()})</span>
    </a>
  )
}
