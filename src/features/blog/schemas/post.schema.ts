import { z } from "zod"

import { POST_PROJECT_IDS } from "@/features/blog/constants/post-projects.constants"
import type { PostProjectId } from "@/features/blog/constants/post-projects.constants"
import { locales } from "@/paraglide/runtime.js"
import type { Locale } from "@/paraglide/runtime.js"

export const postFrontmatterSchema = z.object({
  title: z.string().min(1),
  /** The text for search engines and shared links. */
  description: z.string().trim().min(1),
  /** One short line for the lists. */
  summary: z.string().trim().optional(),
  tags: z.array(z.string()),
  published_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  /** Place in the home page's featured list, 1 first; null when the post is not featured. */
  featured_rank: z.number().int().positive().nullable(),
  /** The series the post belongs to, a key of `SERIES`, and its place in it. */
  series: z.string().nullable(),
  series_order: z.number().int().positive().nullable(),
  /** The slug of the same post in the other language. */
  translation_slug: z.string().nullable(),
  /** The project the post introduces; a card at its end leads there. */
  project: z.enum(POST_PROJECT_IDS).optional()
})

/** A post that is not published yet has no publish date. */
export const draftFrontmatterSchema = postFrontmatterSchema.extend({ published_at: z.null() })

/** Both the folder under `content/` and the path the posts are served from. */
export const postCategorySchema = z.enum(["blog", "notes"])

export type PostCategory = z.infer<typeof postCategorySchema>

export const homePostsInputSchema = z.strictObject({ locale: z.enum(locales) })

export const postsInputSchema = homePostsInputSchema.extend({ category: postCategorySchema })

export const postInputSchema = z.strictObject({
  category: postCategorySchema,
  slug: z.string().regex(/^[a-z0-9-]+$/)
})

/** The search params of the list pages: `?tag=css`. A value of another type is dropped. */
export const postsSearchSchema = z.object({ tag: z.string().optional().catch(undefined) })

export type Post = {
  slug: string
  title: string
  /** A draft has none yet, so its description stands in. */
  summary?: string
  tags: string[]
  publishedAt: string
  featuredRank: number | null
  /** Not published yet; only `pnpm dev` lists it. `publishedAt` is then its last change. */
  isDraft?: boolean
}

/** An h2 or h3 of a post, as its outline lists it. */
export type PostHeading = { id: string; text: string; level: 2 | 3 }

/** A post as a plain link shows it. */
export type PostLink = { slug: string; title: string }

export type PostSeries = {
  /** A key of `SERIES`. */
  name: string
  posts: PostLink[]
}

/** Everything the page of one post shows. */
export type PostDetail = {
  slug: string
  category: PostCategory
  /** The language the post is written in, which can differ from the page's. */
  locale: Locale
  title: string
  description: string
  tags: string[]
  /** Null for a draft. */
  publishedAt: string | null
  /** The last change; the publish date when there was none since. Null when it is not known. */
  updatedAt: string | null
  readingMinutes: number
  translationSlug: string | null
  /** The project the post introduces. */
  project: PostProjectId | null
  headings: PostHeading[]
  html: string
  series: PostSeries | null
  related: Post[]
  /** The posts right before and after this one, in its series or else by date. */
  previous: PostLink | null
  next: PostLink | null
}
