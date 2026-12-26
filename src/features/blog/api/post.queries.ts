import { queryOptions } from "@tanstack/react-query"

import { getHomePosts, getPost, getPosts } from "@/features/blog/api/posts.functions"
import { postKeys } from "@/features/blog/api/query-keys"
import type { PostCategory } from "@/features/blog/schemas/post.schema"
import type { Locale } from "@/paraglide/runtime.js"

// The posts are files in the build, so they cannot change while the page is open.
const POSTS_STALE_TIME = Infinity

export const homePostsQueryOptions = (locale: Locale) =>
  queryOptions({
    queryKey: postKeys.home(locale),
    queryFn: ({ signal }) => getHomePosts({ data: { locale }, signal }),
    staleTime: POSTS_STALE_TIME
  })

export const postsQueryOptions = (category: PostCategory, locale: Locale) =>
  queryOptions({
    queryKey: postKeys.list(category, locale),
    queryFn: ({ signal }) => getPosts({ data: { category, locale }, signal }),
    staleTime: POSTS_STALE_TIME
  })

export const postQueryOptions = (category: PostCategory, slug: string) =>
  queryOptions({
    queryKey: postKeys.detail(category, slug),
    queryFn: ({ signal }) => getPost({ data: { category, slug }, signal }),
    staleTime: POSTS_STALE_TIME
  })
