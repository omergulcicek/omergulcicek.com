import { expect, it } from "vitest"

import { rehypeSingleBackref } from "@/features/blog/helpers/rehype-single-backref"

const text = (value: string) => ({ type: "text", value })
const arrow = (href: string) => ({
  type: "element",
  properties: { href, dataFootnoteBackref: "" }
})

it("keeps the first arrow of a source and drops the others", () => {
  const paragraph = {
    type: "element",
    children: [text("Source"), arrow("#a"), text(" "), arrow("#a-2"), text(" "), arrow("#a-3")]
  }
  rehypeSingleBackref()({ type: "root", children: [paragraph] })

  expect(paragraph.children).toEqual([text("Source"), arrow("#a")])
})
