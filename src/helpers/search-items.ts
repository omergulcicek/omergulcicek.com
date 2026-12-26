import { toSearchText } from "@/helpers/to-search-text"

export type SearchItem = {
  /** Unique across all groups. */
  id: string
  label: string
  /** Shown muted beside the label, and searched too. */
  detail?: string
  /** Searched but not shown. */
  keywords?: readonly string[]
  href: string
  /** Opens another site or a file, in a new tab. */
  external?: boolean
  /** Leaves the router out: for a page in the other language, or an email address. */
  reload?: boolean
  /** The language of the texts, when it is not the page's. */
  lang?: string
}

export type SearchGroup = {
  id: string
  heading: string
  items: readonly SearchItem[]
  /** How many matches it shows, when more than the others do. */
  limit?: number
  /** Listed before anything is typed. */
  suggested?: boolean
}

export type SearchResult = SearchGroup & {
  /** How many items match, with the ones over the limit. */
  total: number
}

type PreparedItem = { item: SearchItem; label: string; text: string }
export type SearchIndex = readonly { group: SearchGroup; items: readonly PreparedItem[] }[]

/** Prepares the texts once, so that typing only compares them. */
export const buildSearchIndex = (groups: readonly SearchGroup[]): SearchIndex =>
  groups.map((group) => ({
    group,
    items: group.items.map((item) => ({
      item,
      label: toSearchText(item.label),
      text: toSearchText([item.label, item.detail, ...(item.keywords ?? [])].join(" "))
    }))
  }))

/** 0 for no match; a match in the label counts more than one in the other texts. */
function getScore({ label, text }: PreparedItem, query: string, words: readonly string[]) {
  if (!words.every((word) => text.includes(word))) return 0
  if (label === query) return 5
  if (label.startsWith(query)) return 4
  if (` ${label}`.includes(` ${query}`)) return 3
  return words.every((word) => label.includes(word)) ? 2 : 1
}

/**
 * The items that hold every word of the query, best match first, at most `limit` per group. The
 * groups keep their own order. Without a query, the suggested groups.
 */
export function searchItems(index: SearchIndex, query: string, limit: number): SearchResult[] {
  if (query.trim() === "") {
    return index
      .filter(({ group }) => group.suggested)
      .map(({ group }) => ({ ...group, total: group.items.length }))
  }

  const text = toSearchText(query)
  if (text === "") return []
  const words = text.split(" ")

  return index
    .map(({ group, items }) => {
      const matches = items
        .map((prepared) => ({ item: prepared.item, score: getScore(prepared, text, words) }))
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
      return { group, matches }
    })
    .filter(({ matches }) => matches.length > 0)
    .map(({ group, matches }) => ({
      ...group,
      items: matches.slice(0, group.limit ?? limit).map(({ item }) => item),
      total: matches.length
    }))
}
