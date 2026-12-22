// @vitest-environment node
import { expect, it } from "vitest"

import { convertMdxToMarkdown } from "@/features/blog/server/mdx-to-markdown.server"

const convert = (source: string) =>
  convertMdxToMarkdown(source, { resolveUrl: (href) => new URL(href, "https://example.com").href })

it("keeps Markdown and makes the addresses absolute", () => {
  expect(convert("## Başlık\n\n[yazı](/blog/a) ve ![g](/img/a.png)")).toBe(
    "## Başlık\n\n[yazı](https://example.com/blog/a) ve ![g](https://example.com/img/a.png)"
  )
})

it("leaves code as it is", () => {
  const source = "```tsx\nconst a = <A />\n// ](/x)\n```"
  expect(convert(source)).toBe(source)
})

it("drops imports, comments and demos, and quotes a notice", () => {
  const source =
    'import X from "x"\n\n{/* not */}\n\n<BlogNotice title="Not">\n  İçerik\n</BlogNotice>\n\n<ViraMaskDemo />'
  expect(convert(source)).toBe("> **Not**\n>\n> İçerik")
})

it("writes out a table with the elements in its cells", () => {
  const source =
    '<MdxTable headers={["A", "B"]} rows={[[<a href="/x">Bağ</a>, <strong>1</strong>], ["a|b", 2]]} />'
  expect(convert(source)).toBe(
    "| A | B |\n| --- | --- |\n| [Bağ](https://example.com/x) | **1** |\n| a\\|b | 2 |"
  )
})

it("lists the values of a chart", () => {
  const source =
    '<BarChart title="Kullanım" description="Oran" data={[{ label: "React", value: 87, display: "%87" }]} />'
  expect(convert(source)).toBe("**Kullanım**\n\nOran\n\n- React: %87")
})

it("turns a chat into a transcript", () => {
  const source =
    '<ChatGroup name="Grup">\n<ChatMessage from="Claude">Merhaba</ChatMessage>\n</ChatGroup>'
  expect(convert(source)).toBe("**Grup**\n\n**Claude:** Merhaba")
})
