import { notFound } from "@tanstack/react-router"
import { createServerFn } from "@tanstack/react-start"

import { renderPostContent } from "@/features/blog/api/render-post-content"
import { SERIES } from "@/features/blog/constants/series.constants"
import { estimateReadingMinutes } from "@/features/blog/helpers/estimate-reading-minutes"
import { getAdjacentPosts } from "@/features/blog/helpers/get-adjacent-posts"
import { getPostSeries } from "@/features/blog/helpers/get-post-series"
import { getRelatedPosts } from "@/features/blog/helpers/get-related-posts"
import { pickHomePosts } from "@/features/blog/helpers/pick-home-posts"
import { sortPosts } from "@/features/blog/helpers/sort-posts"
import {
  homePostsInputSchema,
  postInputSchema,
  postsInputSchema
} from "@/features/blog/schemas/post.schema"
import type { PostDetail, PostLink } from "@/features/blog/schemas/post.schema"
import { getPostImage } from "@/features/blog/server/post-images"
import {
  readDrafts,
  readPostBody,
  readPostIndex,
  readPosts,
  toListedPost
} from "@/features/blog/server/posts"

export const getHomePosts = createServerFn({ method: "GET" })
  .validator(homePostsInputSchema)
  .handler(({ data }) => pickHomePosts(readPosts("blog", data.locale).map(toListedPost)))

export const getPosts = createServerFn({ method: "GET" })
  .validator(postsInputSchema)
  .handler(({ data }) => [
    // Drafts lead the list, so they are easy to find.
    ...sortPosts(readDrafts(data.category, data.locale).map(toListedPost)),
    ...sortPosts(readPosts(data.category, data.locale).map(toListedPost))
  ])

/**
 * The rendered posts. Rendering is the slow part and a build never changes a post, so each one is
 * rendered once for the life of the server; `pnpm dev` renders every time to show edits.
 */
const renderedPosts = new Map<string, PostDetail>()

export const getPost = createServerFn({ method: "GET" })
  .validator(postInputSchema)
  .handler(async ({ data }) => {
    const rendered = renderedPosts.get(data.slug)
    if (rendered?.category === data.category) return rendered

    const index = readPostIndex()
    const record = index.get(data.slug)
    if (record?.category !== data.category) throw notFound()

    const { slug, category, locale, title, description, tags, translationSlug, isDraft } = record
    const body = readPostBody(record)
    const siblings = [...index.values()].filter(
      (post) => post.category === category && post.locale === locale
    )
    const published = sortPosts(siblings.filter((sibling) => !sibling.isDraft)).map(toListedPost)
    const series = getPostSeries(siblings, slug)
    // A post of a series leads to the others of it. Both lists have to come newest first.
    const seriesPosts = series && [...series.posts]
    if (series && !SERIES[series.name]?.newestFirst) seriesPosts?.reverse()
    const { previous, next } = getAdjacentPosts<PostLink>(seriesPosts ?? published, slug)
    const { html, headings } = await renderPostContent(body, {
      locale,
      getImage: getPostImage,
      findPost: (target) => index.get(target)
    })

    const post: PostDetail = {
      slug,
      category,
      locale,
      title,
      description,
      tags,
      publishedAt: isDraft ? null : record.publishedAt,
      updatedAt: record.updatedAt,
      readingMinutes: estimateReadingMinutes(body, locale),
      translationSlug,
      project: record.project,
      headings,
      html,
      series,
      related: getRelatedPosts(published, record),
      previous: previous && { slug: previous.slug, title: previous.title },
      next: next && { slug: next.slug, title: next.title }
    }
    if (!import.meta.env.DEV) renderedPosts.set(slug, post)

    return post
  })
