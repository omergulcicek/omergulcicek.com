import { CountedHeading } from "@/components/shared/CountedHeading"
import { EmphasizedText } from "@/components/shared/EmphasizedText"
import { PageHeader } from "@/components/shared/PageHeader"
import { PosterGrid } from "@/features/films/components/PosterGrid"
import { VideoRow } from "@/features/films/components/VideoRow"
import { TITLE_GROUPS, VIDEO_GROUPS } from "@/features/films/constants/films.constants"
import * as m from "@/paraglide/messages.js"

/** The content of the films page: posters of the films and series, then videos by topic. */
export function AllFilms() {
  return (
    <>
      <PageHeader id="films-title" title={m.films_title()} description={m.films_description()} />
      {TITLE_GROUPS.map(({ kind, label, titles }, index) => {
        const favorite = titles.find(({ isFavorite }) => isFavorite)

        return (
          <section key={kind} aria-labelledby={`films-${kind}`} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h2 id={`films-${kind}`} className="font-medium">
                {label()}
              </h2>
              {favorite && (
                <p className="text-balance text-muted-foreground">
                  <EmphasizedText message={m.films_favorite({ title: favorite.title })} />
                </p>
              )}
            </div>
            <PosterGrid titles={titles} isFirst={index === 0} />
          </section>
        )
      })}
      {VIDEO_GROUPS.map(({ topic, label, videos }) => (
        <section key={topic} aria-labelledby={`films-${topic}`} className="flex flex-col gap-6">
          <CountedHeading
            id={`films-${topic}`}
            title={label()}
            count={m.films_video_count({ count: videos.length })}
          />
          <ul className="grid gap-5 sm:grid-cols-2">
            {videos.map((video) => (
              <li key={video.id}>
                <VideoRow video={video} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
