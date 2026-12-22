import { localizedUrl } from "@/helpers/localized-url"

import type { PostDetail } from "@/features/blog/schemas/post.schema"
import { baseLocale } from "@/paraglide/runtime.js"

type LinkedPost = Pick<PostDetail, "category" | "slug" | "locale" | "translationSlug">

/** A post's address in the language it is written in, whichever language it is read under. */
export const getPostUrl = ({ category, slug, locale }: Omit<LinkedPost, "translationSlug">) =>
  localizedUrl(`/${category}/${slug}`, locale)

/** Both versions of a translated post, with Turkish as the default. Empty for the others. */
export function getPostAlternates(post: LinkedPost) {
  if (!post.translationSlug) return []

  const translation = {
    category: post.category,
    slug: post.translationSlug,
    locale: post.locale === "tr" ? ("en" as const) : ("tr" as const)
  }
  const fallback = post.locale === baseLocale ? post : translation

  return [
    { hrefLang: post.locale, href: getPostUrl(post) },
    { hrefLang: translation.locale, href: getPostUrl(translation) },
    { hrefLang: "x-default", href: getPostUrl(fallback) }
  ]
}
