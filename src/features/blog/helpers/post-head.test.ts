import { expect, it } from "vitest"

import { siteConfig } from "@/config/site.config"

import { getPostHead } from "@/features/blog/helpers/post-head"
import type { PostDetail } from "@/features/blog/schemas/post.schema"

const post: PostDetail = {
  slug: "gitscout",
  category: "blog",
  locale: "tr",
  title: "Gitscout",
  description: "Açıklama",
  tags: [],
  publishedAt: "2026-12-02T09:00:00Z",
  updatedAt: "2026-12-05T09:00:00Z",
  readingMinutes: 1,
  project: null,
  translationSlug: null,
  headings: [],
  html: "",
  series: null,
  related: [],
  previous: null,
  next: null
}
const url = (path: string) => `${siteConfig.url}${path}`

it("names only its own address when there is no translation", () => {
  expect(getPostHead(post).links).toEqual([
    { rel: "canonical", href: url("/blog/gitscout") },
    { rel: "alternate", type: "text/markdown", href: url("/blog/gitscout.md") }
  ])
})

it("points a translated post at both languages, with Turkish as the default", () => {
  const { links } = getPostHead({
    ...post,
    slug: "gitscout-en",
    locale: "en",
    translationSlug: "gitscout"
  })

  expect(links).toEqual([
    { rel: "canonical", href: url("/en/blog/gitscout-en") },
    { rel: "alternate", hrefLang: "en", href: url("/en/blog/gitscout-en") },
    { rel: "alternate", hrefLang: "tr", href: url("/blog/gitscout") },
    { rel: "alternate", hrefLang: "x-default", href: url("/blog/gitscout") },
    { rel: "alternate", type: "text/markdown", href: url("/en/blog/gitscout-en.md") }
  ])
})

it("tells search engines who wrote the post and when", () => {
  const [script] = getPostHead({ ...post, title: "</script> & co" }).scripts

  expect(script?.children).not.toContain("</script>")
  const { "@graph": graph } = JSON.parse(script?.children ?? "")
  expect(graph[0]).toMatchObject({
    "@type": "BlogPosting",
    headline: "</script> & co",
    url: url("/blog/gitscout"),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { "@id": graph[1]["@id"] }
  })
  expect(graph[2].itemListElement.map(({ item }: { item: string }) => item)).toEqual([
    url("/"),
    url("/blog"),
    url("/blog/gitscout")
  ])
})

it("keeps a draft out of search results", () => {
  expect(getPostHead({ ...post, publishedAt: null }).meta).toContainEqual({
    name: "robots",
    content: "noindex"
  })
})
