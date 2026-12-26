import { z } from "zod"

const idSchema = z.string().regex(/^[a-z0-9-]+$/)

export const booksSchema = z.array(
  z.strictObject({
    id: idSchema,
    title: z.string().min(1),
    authors: z.array(z.string().min(1)).min(1),
    /** An id from `BOOK_GENRES`; the tests check that it exists. */
    genre: idSchema,
    url: z.url().nullable(),
    /** The cover is at `/media/books/<id>.webp`. */
    hasCover: z.boolean(),
    /** Taken from the cover; paints the book's spine. */
    color: z.string().regex(/^#[0-9a-f]{6}$/)
  })
)

/** `?genre=` picks a shelf or a genre. The router reads `?q=1453` as a number, so `q` takes both. */
export const librarySearchSchema = z.object({
  genre: z.string().optional().catch(undefined),
  q: z
    .union([z.string(), z.number()])
    .transform((value) => String(value))
    .optional()
    .catch(undefined)
})

export type Book = z.infer<typeof booksSchema>[number]
