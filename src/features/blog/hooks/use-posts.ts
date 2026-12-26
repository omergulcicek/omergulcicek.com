import { useSuspenseQuery } from "@tanstack/react-query"

import { postsQueryOptions } from "@/features/blog/api/post.queries"
import type { PostCategory } from "@/features/blog/schemas/post.schema"
import { getLocale } from "@/paraglide/runtime.js"

export function usePosts(category: PostCategory) {
  return useSuspenseQuery(postsQueryOptions(category, getLocale()))
}
