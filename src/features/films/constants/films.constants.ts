import titleData from "@/features/films/constants/titles.json"
import videoData from "@/features/films/constants/videos.json"
import { titlesSchema, videosSchema } from "@/features/films/schemas/film.schema"
import type { FilmTitle, Video } from "@/features/films/schemas/film.schema"
import * as m from "@/paraglide/messages.js"

const titles = titlesSchema.parse(titleData)
const videos = videosSchema.parse(videoData)

export const TITLE_GROUPS: { kind: FilmTitle["kind"]; label: () => string; titles: FilmTitle[] }[] =
  [
    {
      kind: "film",
      label: m.films_group_films,
      titles: titles.filter(({ kind }) => kind === "film")
    },
    {
      kind: "series",
      label: m.films_group_series,
      titles: titles.filter(({ kind }) => kind === "series")
    }
  ]

const TOPICS: { topic: Video["topic"]; label: () => string }[] = [
  { topic: "football", label: m.films_topic_football },
  { topic: "esports", label: m.films_topic_esports },
  { topic: "sports", label: m.films_topic_sports },
  { topic: "screen", label: m.films_topic_screen }
]

export const VIDEO_GROUPS = TOPICS.map(({ topic, label }) => ({
  topic,
  label,
  videos: videos.filter((video) => video.topic === topic)
}))
