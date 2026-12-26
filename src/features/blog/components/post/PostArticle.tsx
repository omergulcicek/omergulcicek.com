import { useRef } from "react"
import type { ReactNode } from "react"

import { localizedUrl } from "@/helpers/localized-url"

import { SectionHeader } from "@/components/shared/SectionHeader"
import { PostHeader } from "@/features/blog/components/post/PostHeader"
import { PostImageViewer } from "@/features/blog/components/post/PostImageViewer"
import { PostNeighbors } from "@/features/blog/components/post/PostNeighbors"
import { PostOutline, PostOutlineMenu } from "@/features/blog/components/post/PostOutline"
import { PostProject } from "@/features/blog/components/post/PostProject"
import { PostSeriesList } from "@/features/blog/components/post/PostSeriesList"
import { PostShare } from "@/features/blog/components/post/PostShare"
import { PostList } from "@/features/blog/components/PostList"
import { splitSources } from "@/features/blog/helpers/split-sources"
import { usePost } from "@/features/blog/hooks/use-post"
import { usePostContent } from "@/features/blog/hooks/use-post-content"
import { usePostDemos } from "@/features/blog/hooks/use-post-demos"
import type { PostCategory } from "@/features/blog/schemas/post.schema"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

const RELATED_ID = "related-posts"

/** An outline of one heading would only repeat it. */
const MIN_HEADINGS = 2

type PostArticleProps = {
  category: PostCategory
  slug: string
  /** Drawings by slug, for the related posts. */
  thumbnails: Partial<Record<string, ReactNode>>
}

/** A post with everything around it. Its text is HTML from the server, which hooks bring to life. */
export function PostArticle({ category, slug, thumbnails }: PostArticleProps) {
  const { data: post } = usePost(category, slug)
  const contentRef = useRef<HTMLDivElement>(null)
  usePostContent(contentRef, post.html)
  usePostDemos(contentRef, post.html)

  const { text, sources } = splitSources(post.html)
  const hasOutline = post.headings.length >= MIN_HEADINGS
  // The list links to posts in the page's language; elsewhere they would lead to the wrong one.
  const hasRelated =
    post.related.length > 0 && (category === "notes" || post.locale === getLocale())

  // One way onward is enough. The notes read like a diary, so theirs always has the dates too.
  const hasNeighbors = category === "notes" || post.series !== null || !hasRelated

  return (
    <>
      <article className="relative flex flex-col gap-8">
        <PostHeader post={post} />
        {hasOutline ? <PostOutlineMenu headings={post.headings} locale={post.locale} /> : null}
        <div ref={contentRef}>
          <div
            lang={post.locale}
            className="post-content"
            dangerouslySetInnerHTML={{ __html: text }}
          />
          {post.project ? <PostProject id={post.project} locale={post.locale} /> : null}
          {/* Where the reading ends: the sources below are for looking up. */}
          {post.publishedAt ? (
            <div className="mt-8">
              <PostShare
                title={post.title}
                url={localizedUrl(`/${category}/${slug}`, post.locale)}
              />
            </div>
          ) : null}
          {sources ? (
            <div
              lang={post.locale}
              className="post-content mt-10"
              dangerouslySetInnerHTML={{ __html: sources }}
            />
          ) : null}
        </div>
        {hasOutline ? <PostOutline headings={post.headings} locale={post.locale} /> : null}
        <PostImageViewer contentRef={contentRef} html={post.html} />
      </article>
      <footer className="flex flex-col gap-12">
        {post.series ? <PostSeriesList post={post} series={post.series} /> : null}
        {!post.series && hasRelated ? (
          <section aria-labelledby={RELATED_ID}>
            <SectionHeader id={RELATED_ID} title={m.post_related()} />
            <PostList posts={post.related} category={category} thumbnails={thumbnails} />
          </section>
        ) : null}
        {hasNeighbors ? <PostNeighbors post={post} /> : null}
      </footer>
    </>
  )
}
