import { ReviewCard } from "@/features/blog/components/mdx/ReviewCard"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

type MediaInfoProps = {
  title: string
  link?: string
  /** "Film" or "Dizi", as the post writes it. */
  type?: string
  year?: number
  imdbRating?: string
  director?: string
  directorLink?: string
  myRating?: number
  isFavorite?: boolean
  locale: Locale
}

/** `<MediaInfo>`: the film or series a post is about. */
export function MediaInfo({
  title,
  link,
  type,
  year,
  imdbRating,
  director,
  directorLink,
  myRating,
  isFavorite,
  locale
}: MediaInfoProps) {
  return (
    <ReviewCard
      title={title}
      href={link}
      kind={[type, year].filter(Boolean).join(" · ")}
      facts={[
        ...(director
          ? [{ label: m.post_director({}, { locale }), value: director, href: directorLink }]
          : []),
        ...(imdbRating
          ? [
              {
                label: "IMDb",
                value: (
                  <span className="font-mono text-mono-sm tabular-nums">
                    {Number(imdbRating).toLocaleString(locale, { minimumFractionDigits: 1 })}
                    <span className="text-muted-foreground"> / 10</span>
                  </span>
                )
              }
            ]
          : [])
      ]}
      score={myRating}
      isFavorite={isFavorite}
      locale={locale}
    />
  )
}
