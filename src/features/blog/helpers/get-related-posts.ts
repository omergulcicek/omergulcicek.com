type TaggedPost = { slug: string; tags: readonly string[] }

const MAX_RELATED = 3

/**
 * The posts that share the most tags with the current one. The list comes newest first and the
 * sort is stable, so a tie goes to the newer post.
 */
export function getRelatedPosts<T extends TaggedPost>(posts: readonly T[], current: TaggedPost) {
  return posts
    .filter(({ slug }) => slug !== current.slug)
    .map((post) => ({
      post,
      shared: post.tags.filter((tag) => current.tags.includes(tag)).length
    }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, MAX_RELATED)
    .map(({ post }) => post)
}
