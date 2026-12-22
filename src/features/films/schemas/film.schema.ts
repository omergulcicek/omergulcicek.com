import { z } from "zod"

const idSchema = z.string().regex(/^[a-z0-9-]+$/)

/** Films and series. The poster is at `/media/films/<id>.webp`. */
export const titlesSchema = z.array(
  z.strictObject({
    id: idSchema,
    title: z.string().min(1),
    kind: z.enum(["film", "series"]),
    url: z.url(),
    /** The one he likes most of its kind; it leads the posters. */
    isFavorite: z.boolean()
  })
)

/** YouTube videos. The picture is at `/media/films/<id>.webp`. */
export const videosSchema = z.array(
  z.strictObject({
    id: idSchema,
    /** His own label for the video, not the name it has on YouTube. */
    title: z.strictObject({ tr: z.string().min(1), en: z.string().min(1) }),
    topic: z.enum(["football", "esports", "sports", "screen"]),
    channel: z.string().min(1),
    url: z.url()
  })
)

export type FilmTitle = z.infer<typeof titlesSchema>[number]
export type Video = z.infer<typeof videosSchema>[number]
