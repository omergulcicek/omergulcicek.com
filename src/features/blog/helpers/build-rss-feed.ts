import { escapeXml } from "@/helpers/escape-xml"

type FeedItem = {
  title: string
  url: string
  description: string
  tags: string[]
  publishedAt: string
}

type FeedChannel = {
  title: string
  description: string
  /** The address of the list page. */
  url: string
  feedUrl: string
  language: string
  author: string
}

/** An RSS 2.0 feed. The items come newest first and carry the description, not the whole post. */
export function buildRssFeed(channel: FeedChannel, items: readonly FeedItem[]) {
  const [newest] = items

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
${[
  `    <title>${escapeXml(channel.title)}</title>`,
  `    <link>${escapeXml(channel.url)}</link>`,
  `    <description>${escapeXml(channel.description)}</description>`,
  `    <language>${channel.language}</language>`,
  `    <managingEditor>${escapeXml(channel.author)}</managingEditor>`,
  ...(newest
    ? [`    <lastBuildDate>${new Date(newest.publishedAt).toUTCString()}</lastBuildDate>`]
    : []),
  `    <atom:link href="${escapeXml(channel.feedUrl)}" rel="self" type="application/rss+xml"/>`,
  ...items.flatMap((item) => [
    "    <item>",
    `      <title>${escapeXml(item.title)}</title>`,
    `      <link>${escapeXml(item.url)}</link>`,
    `      <guid isPermaLink="true">${escapeXml(item.url)}</guid>`,
    `      <description>${escapeXml(item.description)}</description>`,
    ...item.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`),
    `      <pubDate>${new Date(item.publishedAt).toUTCString()}</pubDate>`,
    "    </item>"
  ])
].join("\n")}
  </channel>
</rss>
`
}
