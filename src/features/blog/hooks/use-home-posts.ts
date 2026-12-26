import { useSuspenseQuery } from "@tanstack/react-query"

import { homePostsQueryOptions } from "@/features/blog/api/post.queries"
import { getLocale } from "@/paraglide/runtime.js"

export function useHomePosts() {
  return useSuspenseQuery(homePostsQueryOptions(getLocale()))
}
