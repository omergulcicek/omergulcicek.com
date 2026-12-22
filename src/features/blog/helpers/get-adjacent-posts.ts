/** The posts right before and after one in time. The list comes newest first. */
export function getAdjacentPosts<T extends { slug: string }>(posts: readonly T[], slug: string) {
  const index = posts.findIndex((post) => post.slug === slug)
  // A draft has no place in time yet.
  if (index === -1) return { previous: null, next: null }

  return { previous: posts[index + 1] ?? null, next: posts[index - 1] ?? null }
}
