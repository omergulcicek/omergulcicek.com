import type { Video } from "@/features/films/schemas/film.schema"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

export function VideoRow({ video }: { video: Video }) {
  const { id, title, channel, url } = video

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-3.5 rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <img
        src={`/media/films/${id}.webp`}
        alt=""
        width={112}
        height={63}
        loading="lazy"
        decoding="async"
        className="aspect-video w-[112px] shrink-0 rounded-md bg-card object-cover outline -outline-offset-1 outline-foreground/10"
      />
      <span className="flex min-w-0 flex-col gap-0.5 wrap-anywhere">
        <span className="text-[0.9375rem] leading-snug text-balance text-foreground/90 transition-colors duration-150 ease-out group-hover:text-foreground">
          {title[getLocale()]}
        </span>
        <span className="line-clamp-1 text-sm text-muted-foreground">{channel}</span>
      </span>
      <span className="sr-only">({m.projects_opens_new_tab()})</span>
    </a>
  )
}
