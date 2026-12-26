import { SERIES } from "@/features/blog/constants/series.constants"
import type { PostSeries } from "@/features/blog/schemas/post.schema"

type SeriesPost = { slug: string; title: string; series: string | null; seriesOrder: number | null }

/** The series of the post, with its posts in order. Null when the post stands alone. */
export function getPostSeries(posts: readonly SeriesPost[], slug: string): PostSeries | null {
  const name = posts.find((post) => post.slug === slug)?.series
  if (!name) return null

  const members = posts
    .filter(({ series }) => series === name)
    .sort((a, b) => (a.seriesOrder ?? Infinity) - (b.seriesOrder ?? Infinity))
    .map((post) => ({ slug: post.slug, title: post.title }))
  if (members.length < 2) return null

  return { name, posts: SERIES[name]?.newestFirst ? members.reverse() : members }
}
