import type { PostCategory } from "@/features/blog/schemas/post.schema"
import type { Locale } from "@/paraglide/runtime.js"

export const postKeys = {
  all: ["posts"] as const,
  home: (locale: Locale) => [...postKeys.all, "home", locale] as const,
  list: (category: PostCategory, locale: Locale) =>
    [...postKeys.all, "list", category, locale] as const,
  detail: (category: PostCategory, slug: string) =>
    [...postKeys.all, "detail", category, slug] as const
}
