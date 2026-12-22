import type { PostProjectId } from "@/features/blog/constants/post-projects.constants"
import { parseFrontmatter } from "@/features/blog/helpers/parse-frontmatter"
import type { PostAddress } from "@/features/blog/helpers/resolve-post-link"
import { draftFrontmatterSchema, postFrontmatterSchema } from "@/features/blog/schemas/post.schema"
import type { Post, PostCategory } from "@/features/blog/schemas/post.schema"
import { locales } from "@/paraglide/runtime.js"
import type { Locale } from "@/paraglide/runtime.js"

/** A post with everything its file says. */
export type PostRecord = Post &
  PostAddress & {
    description: string
    /** The last change; the publish date when there was none since. Null when it is not known. */
    updatedAt: string | null
    series: string | null
    seriesOrder: number | null
    project: PostProjectId | null
  }

/** Every post's source, read at build time. Server only, so the texts stay out of the browser bundle. */
const FILES = import.meta.glob<string>("/content/{blog,notes}/*/*.mdx", {
  query: "?raw",
  import: "default",
  eager: true
})

/**
 * The posts that wait in the database, copied by `pnpm drafts:pull`. A build replaces `DEV` with
 * false, so neither the files nor their names get into it.
 */
const DRAFT_FILES = import.meta.env.DEV
  ? import.meta.glob<string>("/content-drafts/{blog,notes}/*/*.mdx", {
      query: "?raw",
      import: "default",
      eager: true
    })
  : {}

const getFolder = (category: PostCategory, locale: Locale) =>
  `${category}/${category === "notes" ? "tr" : locale}/`

const getSlug = (path: string, folder: string) => path.slice(folder.length, -".mdx".length)

/**
 * The moments when one statement touched many rows of the old database at once. They say nothing
 * about when those posts last changed.
 */
const BULK_UPDATES = new Set([
  "2026-10-19T09:46:12.602879+00:00",
  "2026-10-19T10:50:46.106157+00:00",
  "2026-11-10T19:03:39.043896+00:00",
  "2026-11-10T19:32:53.830079+00:00"
])

function getLastChange(publishedAt: string | null, updatedAt: string) {
  // A post scheduled ahead of time was last edited before it was published.
  if (publishedAt && Date.parse(publishedAt) > Date.parse(updatedAt)) return publishedAt

  return BULK_UPDATES.has(updatedAt) ? null : updatedAt
}

/** The posts of a folder under `content/` or `content-drafts/`. */
function readFolder(category: PostCategory, locale: Locale, isDraft: boolean): PostRecord[] {
  const folder = `/${isDraft ? "content-drafts" : "content"}/${getFolder(category, locale)}`

  return Object.entries(isDraft ? DRAFT_FILES : FILES)
    .filter(([path]) => path.startsWith(folder))
    .map(([path, source]) => {
      const frontmatter = parseFrontmatter(source)
      const post = isDraft
        ? draftFrontmatterSchema.parse(frontmatter)
        : postFrontmatterSchema.parse(frontmatter)

      return {
        slug: getSlug(path, folder),
        category,
        locale: category === "notes" ? "tr" : locale,
        title: post.title,
        description: post.description,
        summary: post.summary ?? post.description,
        tags: post.tags,
        // A draft is dated by its last change.
        publishedAt: post.published_at ?? post.updated_at,
        updatedAt: getLastChange(post.published_at, post.updated_at),
        featuredRank: isDraft ? null : post.featured_rank,
        series: post.series,
        seriesOrder: post.series_order,
        translationSlug: post.translation_slug,
        project: post.project ?? null,
        ...(isDraft && { isDraft })
      }
    })
}

/** What a list shows of a post; the rest would only make the page heavier. */
export const toListedPost = ({
  slug,
  title,
  summary,
  tags,
  publishedAt,
  featuredRank,
  isDraft
}: PostRecord): Post => ({
  slug,
  title,
  summary,
  tags,
  publishedAt,
  featuredRank,
  ...(isDraft && { isDraft })
})

/**
 * The posts a language lists: `content/<category>/<locale>/<slug>.mdx`. Notes are only written in
 * Turkish, so every language lists the Turkish ones.
 */
export const readPosts = (category: PostCategory, locale: Locale) =>
  readFolder(category, locale, false)

/** The unpublished posts of a list. Always empty outside `pnpm dev`. */
export const readDrafts = (category: PostCategory, locale: Locale) =>
  readFolder(category, locale, true)

/** Every post by its slug, which no two posts share. Drafts are in it only under `pnpm dev`. */
export function readPostIndex() {
  const folders = [...locales.map((locale) => ["blog", locale] as const), ["notes", "tr"] as const]

  return new Map(
    folders
      .flatMap(([category, locale]) => [
        ...readPosts(category, locale),
        ...readDrafts(category, locale)
      ])
      .map((post) => [post.slug, post])
  )
}

/** The MDX of a post, without its frontmatter. */
export function readPostBody({ category, locale, slug, isDraft }: PostRecord) {
  const file = `${getFolder(category, locale)}${slug}.mdx`
  const source = isDraft ? DRAFT_FILES[`/content-drafts/${file}`] : FILES[`/content/${file}`]
  if (source === undefined) throw new Error(`The post ${slug} has no file`)

  return source.replace(/^---\n[\s\S]*?\n---\n/, "")
}
