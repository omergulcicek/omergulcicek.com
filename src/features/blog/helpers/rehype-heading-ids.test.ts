import { expect, it } from "vitest"

import { rehypeHeadingIds } from "@/features/blog/helpers/rehype-heading-ids"
import type { PostHeading } from "@/features/blog/schemas/post.schema"

const heading = (tagName: string, value: string, properties = {}) => ({
  type: "element",
  tagName,
  properties,
  children: [{ type: "element", tagName: "strong", children: [{ type: "text", value }] }]
})

it("gives each h2 and h3 an id of its own and lists them", () => {
  const headings: PostHeading[] = []
  const tree = {
    type: "root",
    children: [
      heading("h2", "Neden Zustand?"),
      heading("h3", "Sonuç"),
      heading("h4", "Küçük"),
      heading("h2", "Sonuç"),
      heading("h2", "Kaynaklar", { id: "footnote-label" })
    ]
  }
  rehypeHeadingIds(headings)()(tree)

  expect(headings).toEqual([
    { id: "neden-zustand", text: "Neden Zustand?", level: 2 },
    { id: "sonuc", text: "Sonuç", level: 3 },
    { id: "sonuc-2", text: "Sonuç", level: 2 },
    { id: "footnote-label", text: "Kaynaklar", level: 2 }
  ])
  expect(tree.children.map(({ properties }) => properties)).toEqual([
    { id: "neden-zustand" },
    { id: "sonuc" },
    {},
    { id: "sonuc-2" },
    { id: "footnote-label" }
  ])
})
