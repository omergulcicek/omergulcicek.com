import { RETIRED_POSTS } from "@/features/blog/constants/retired-posts.constants"

const SLUG_PATTERN = /^[a-z0-9-]+$/

/** What an address's slug leads to: the post itself, the post that replaced it (301) or nothing. */
export function resolvePostSlug(
  slug: string
): { kind: "post" } | { kind: "moved"; slug: string } | { kind: "not-found" } {
  if (!SLUG_PATTERN.test(slug)) return { kind: "not-found" }

  const replacement = RETIRED_POSTS[slug]
  return replacement ? { kind: "moved", slug: replacement } : { kind: "post" }
}
