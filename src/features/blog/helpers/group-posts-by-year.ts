import { POST_TIME_ZONE } from "@/features/blog/helpers/format-post-date"
import type { Post } from "@/features/blog/schemas/post.schema"

const yearFormat = new Intl.DateTimeFormat("en", { year: "numeric", timeZone: POST_TIME_ZONE })

/** Splits a sorted list into years, as shown in the post dates. Years and posts keep their order. */
export function groupPostsByYear(posts: readonly Post[]) {
  const years = new Map<string, Post[]>()

  for (const post of posts) {
    const year = yearFormat.format(new Date(post.publishedAt))
    const group = years.get(year)
    if (group) group.push(post)
    else years.set(year, [post])
  }

  return [...years].map(([year, yearPosts]) => ({ year, posts: yearPosts }))
}
