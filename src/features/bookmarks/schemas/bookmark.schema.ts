import { z } from "zod"

/** Order here is the order of the filter and the page. */
export const BOOKMARK_CATEGORIES = ["blogs", "packages", "sites"] as const

const categorySchema = z.enum(BOOKMARK_CATEGORIES)

export const bookmarksSchema = z.array(
  z.strictObject({
    id: z.string().regex(/^[a-z0-9-]+$/),
    title: z.string().min(1),
    url: z.url(),
    category: categorySchema,
    description: z.strictObject({ tr: z.string().min(1), en: z.string().min(1) })
  })
)

/** `?category=packages` filters the list; an unknown value is dropped. */
export const bookmarksSearchSchema = z.object({
  category: categorySchema.optional().catch(undefined)
})

export type Bookmark = z.infer<typeof bookmarksSchema>[number]
export type BookmarkCategory = z.infer<typeof categorySchema>
