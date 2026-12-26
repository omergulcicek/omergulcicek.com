const withoutDashes = (id: string) => id.replaceAll("-", "")

/**
 * Points a link inside the post at its heading. Older posts were written for a site that made the
 * ids with other dashes ("2020nin-ozeti" for "2020-nin-ozeti"), so the dashes do not count.
 */
export function resolveFragment(href: string, headings: readonly { id: string }[]) {
  if (!href.startsWith("#")) return href

  const id = decodeURIComponent(href.slice(1))
  const isExact = headings.some((heading) => heading.id === id)
  const match = headings.find((heading) => withoutDashes(heading.id) === withoutDashes(id))

  return isExact || !match ? href : `#${match.id}`
}
