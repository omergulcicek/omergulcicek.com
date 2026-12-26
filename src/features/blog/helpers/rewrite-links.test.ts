import { expect, it } from "vitest"

import { rewriteLinks } from "@/features/blog/helpers/rewrite-links"

it("resolves an address with its escaping undone and applied again", () => {
  const seen: string[] = []
  const html = rewriteLinks('<a href="/a?x=1&amp;y=2" class="b">c</a>', (href) => {
    seen.push(href)
    return `${href}&z="`
  })

  expect(seen).toEqual(["/a?x=1&y=2"])
  expect(html).toBe('<a href="/a?x=1&amp;y=2&amp;z=&quot;" class="b">c</a>')
})

it("opens only other sites in a new tab", () => {
  const html = rewriteLinks(
    '<a href="https://a.dev">a</a><a target="_blank" rel="x" href="/b">b</a>',
    (href) => href
  )

  expect(html).toBe(
    '<a href="https://a.dev" target="_blank" rel="noreferrer">a</a><a href="/b">b</a>'
  )
})

it("leaves tags that are not links alone", () => {
  const html = '<a id="x">a</a><abbr title="b">b</abbr>&lt;a href="c"&gt;'

  expect(rewriteLinks(html, () => "changed")).toBe(html)
})
