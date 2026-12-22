import { useSuspenseQuery } from "@tanstack/react-query"

import { postQueryOptions } from "@/features/blog/api/post.queries"
import type { PostCategory } from "@/features/blog/schemas/post.schema"

export function usePost(category: PostCategory, slug: string) {
  return useSuspenseQuery(postQueryOptions(category, slug))
}
