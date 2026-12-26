import type { ReactNode } from "react"

import { PageHeader } from "@/components/shared/PageHeader"
import { PostList } from "@/features/blog/components/PostList"
import { TagFilter } from "@/features/blog/components/TagFilter"
import { groupPostsByYear } from "@/features/blog/helpers/group-posts-by-year"
import { useFilteredPosts } from "@/features/blog/hooks/use-filtered-posts"
import type { PostCategory } from "@/features/blog/schemas/post.schema"
import * as m from "@/paraglide/messages.js"

const PAGE_TEXTS = {
  blog: { title: m.nav_blog, description: m.blog_description },
  notes: { title: m.nav_notes, description: m.notes_description }
}

type AllPostsProps = {
  category: PostCategory
  /** Drawings by slug. The route passes them, so each page loads only its own. */
  thumbnails: Partial<Record<string, ReactNode>>
  /** A low decorative strip between the introduction and the filter. */
  strip?: ReactNode
}

/** The content of the blog and notes pages: every post of a category, newest first, split by year and filtered by tag. */
export function AllPosts({ category, thumbnails, strip }: AllPostsProps) {
  const { posts, filterTags, selected } = useFilteredPosts(category)
  const { title, description } = PAGE_TEXTS[category]
  const titleId = `${category}-title`

  return (
    <section aria-labelledby={titleId} className="flex flex-col gap-12">
      <div className="flex flex-col gap-8">
        <PageHeader id={titleId} title={title()} description={description()} />
        {strip}
        {filterTags.length > 0 ? (
          <TagFilter category={category} tags={filterTags} selected={selected} />
        ) : null}
        {/* Always there, because a live region only announces the changes after it appears. */}
        <p role="status" className="sr-only">
          {selected?.label ?? m.blog_filter_all()}: {m.blog_post_count({ count: posts.length })}
        </p>
      </div>
      {groupPostsByYear(posts).map(({ year, posts: yearPosts }) => (
        <section key={year} aria-labelledby={`posts-${year}`}>
          <div className="flex items-baseline gap-2 font-mono">
            <h2 id={`posts-${year}`} className="font-medium tracking-tight">
              {year}
            </h2>
            <span
              aria-hidden="true"
              className="size-0.75 self-center rounded-full bg-muted-foreground"
            />
            <span className="text-mono-sm text-muted-foreground">
              {m.blog_post_count({ count: yearPosts.length })}
            </span>
          </div>
          <PostList posts={yearPosts} category={category} thumbnails={thumbnails} />
        </section>
      ))}
    </section>
  )
}
