import type { Bookmark } from "@/features/bookmarks/schemas/bookmark.schema"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

export function BookmarkRow({ bookmark }: { bookmark: Bookmark }) {
  const { id, title, url, description } = bookmark

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full items-center gap-3.5 rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      {/* Dimmed, because many of the pictures are white and glare on the dark page. */}
      <img
        src={`/media/bookmarks/${id}.webp`}
        alt=""
        width={112}
        height={63}
        loading="lazy"
        decoding="async"
        className="aspect-video w-[112px] shrink-0 rounded-md bg-card object-cover outline -outline-offset-1 outline-foreground/10 brightness-75 transition-[filter] duration-300 ease-out group-hover:brightness-100 group-focus-visible:brightness-100 motion-reduce:transition-none"
      />
      <span className="flex min-w-0 flex-col gap-0.5 wrap-anywhere">
        <span className="text-[0.9375rem] leading-snug text-balance text-foreground/90 transition-colors duration-150 ease-out group-hover:text-foreground">
          {title}
          <span className="sr-only"> ({m.projects_opens_new_tab()})</span>
        </span>
        <span className="text-sm leading-snug text-balance text-muted-foreground">
          {description[getLocale()]}
        </span>
      </span>
    </a>
  )
}
