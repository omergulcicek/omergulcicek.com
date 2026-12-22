import { useSearch } from "@tanstack/react-router"

import { countTags, filterPostsByTag, pickFilterTags } from "@/features/blog/helpers/post-tags"
import { usePosts } from "@/features/blog/hooks/use-posts"
import { postsSearchSchema } from "@/features/blog/schemas/post.schema"
import type { PostCategory } from "@/features/blog/schemas/post.schema"
import { getLocale } from "@/paraglide/runtime.js"

/** The posts of a category that match the tag in the URL. A tag none of them has is ignored. */
export function useFilteredPosts(category: PostCategory) {
  const { data: posts } = usePosts(category)
  const { tag } = postsSearchSchema.parse(useSearch({ strict: false }))
  const locale = getLocale()

  const tags = countTags(posts, locale)
  const selected = tags.find(({ slug }) => slug === tag)

  return {
    posts: filterPostsByTag(posts, selected, locale),
    filterTags: pickFilterTags(tags, posts.length, selected),
    selected
  }
}
