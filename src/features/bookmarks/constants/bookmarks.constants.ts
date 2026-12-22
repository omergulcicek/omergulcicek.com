import bookmarkData from "@/features/bookmarks/constants/bookmarks.json"
import { BOOKMARK_CATEGORIES, bookmarksSchema } from "@/features/bookmarks/schemas/bookmark.schema"
import type { BookmarkCategory } from "@/features/bookmarks/schemas/bookmark.schema"
import * as m from "@/paraglide/messages.js"

const LABELS: Record<BookmarkCategory, () => string> = {
  blogs: m.bookmarks_blogs,
  packages: m.bookmarks_packages,
  sites: m.bookmarks_sites
}

const { compare } = new Intl.Collator("tr", { sensitivity: "base" })
const bookmarks = bookmarksSchema.parse(bookmarkData).sort((a, b) => compare(a.title, b.title))

export const BOOKMARK_GROUPS = BOOKMARK_CATEGORIES.map((category) => ({
  category,
  label: LABELS[category],
  bookmarks: bookmarks.filter((bookmark) => bookmark.category === category)
}))
