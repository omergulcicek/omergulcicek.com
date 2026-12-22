import { sortPosts } from "@/features/blog/helpers/sort-posts"
import type { Post } from "@/features/blog/schemas/post.schema"

const FEATURED_COUNT = 3
const TOTAL_COUNT = 5

/**
 * The two lists of the home page: the featured posts in their own order, then the latest of the
 * others. Together they are always five, so with fewer featured posts the latest list grows.
 */
export function pickHomePosts(posts: readonly Post[]) {
  const featured = posts
    .filter((post) => post.featuredRank !== null)
    .sort((a, b) => (a.featuredRank ?? 0) - (b.featuredRank ?? 0))
    .slice(0, FEATURED_COUNT)
  const latest = sortPosts(posts.filter((post) => !featured.includes(post))).slice(
    0,
    TOTAL_COUNT - featured.length
  )

  return { featured, latest }
}
