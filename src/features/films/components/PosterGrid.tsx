import { cn } from "cn"

import type { FilmTitle } from "@/features/films/schemas/film.schema"
import * as m from "@/paraglide/messages.js"

type PosterGridProps = {
  titles: readonly FilmTitle[]
  /** The posters on screen at load, fetched first. */
  isFirst?: boolean
}

/** Posters without captions, since each one carries its title. The favorite is twice as large. */
export function PosterGrid({ titles, isFirst = false }: PosterGridProps) {
  return (
    <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
      {titles.map(({ id, title, url, isFavorite }) => (
        <li key={id} className={cn(isFavorite && "col-span-2 row-span-2")}>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="group block h-full rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <img
              src={`/media/films/${id}.webp`}
              alt={title}
              lang="tr"
              title={title}
              width={isFavorite ? 368 : 272}
              height={isFavorite ? 552 : 408}
              loading={isFirst ? "eager" : "lazy"}
              fetchPriority={isFirst && isFavorite ? "high" : undefined}
              decoding="async"
              className="aspect-2/3 h-full w-full rounded-md bg-card object-cover outline -outline-offset-1 outline-foreground/10 transition-[filter] duration-300 ease-out group-hover:brightness-115 motion-reduce:transition-none"
            />
            <span className="sr-only">({m.projects_opens_new_tab()})</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
