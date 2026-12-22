import type { Post } from "@/features/blog/schemas/post.schema"

/** Newest first. Returns a new array. */
export function sortPosts<T extends Pick<Post, "publishedAt">>(posts: readonly T[]) {
  return [...posts].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
}
