import { EN_TAG_LABELS } from "@/features/blog/constants/tag-labels.constants"
import { toSlug } from "@/features/blog/helpers/to-slug"
import type { Locale } from "@/paraglide/runtime.js"

type TaggedPost = { tags: readonly string[] }

export type PostTag = { slug: string; label: string; count: number }

const MAX_TAGS = 7
/** A tag on a single post is too thin to filter by. */
const MIN_TAG_POSTS = 2
/** A shorter list is quick to read in full, so it offers no filter. */
const MIN_POSTS_TO_FILTER = 30

/** A tag, which the posts write in Turkish, in the locale. */
export const getTagLabel = (tag: string, locale: Locale) =>
  locale === "en" ? (EN_TAG_LABELS[tag] ?? tag) : tag

/** The tags of the posts in the locale, most used first and ties in alphabetical order. */
export function countTags(posts: readonly TaggedPost[], locale: Locale): PostTag[] {
  const counts = new Map<string, number>()
  for (const { tags } of posts) {
    for (const tag of tags) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  }

  const collator = new Intl.Collator(locale)

  return [...counts]
    .map(([tag, count]) => {
      const label = getTagLabel(tag, locale)
      // The slug follows the label, as on the old site: `?tag=ai` in English, `?tag=yapay-zeka` in Turkish.
      return { slug: toSlug(label), label, count }
    })
    .sort((a, b) => b.count - a.count || collator.compare(a.label, b.label))
}

/** The tags to offer as filters. The selected one is always among them, last when it is a rare one. */
export function pickFilterTags(
  tags: readonly PostTag[],
  postCount: number,
  selected: PostTag | undefined
) {
  const picked =
    postCount < MIN_POSTS_TO_FILTER
      ? []
      : tags.filter(({ count }) => count >= MIN_TAG_POSTS).slice(0, MAX_TAGS)

  return selected && !picked.includes(selected) ? [...picked, selected] : picked
}

/** The posts with the tag, in their own order; every post without one. */
export function filterPostsByTag<T extends TaggedPost>(
  posts: readonly T[],
  tag: PostTag | undefined,
  locale: Locale
) {
  if (!tag) return [...posts]

  return posts.filter((post) => countTags([post], locale).some(({ slug }) => slug === tag.slug))
}
