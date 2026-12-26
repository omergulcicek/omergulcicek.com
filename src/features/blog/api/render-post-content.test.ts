// @vitest-environment node
import { describe, expect, it } from "vitest"

import { renderPostContent } from "@/features/blog/api/render-post-content"
import { DEMO_LOADERS } from "@/features/blog/components/demos/demo-loaders"
import { DEMO_NAMES } from "@/features/blog/constants/demos.constants"
import { getPostImage } from "@/features/blog/server/post-images"
import { readPostBody, readPostIndex } from "@/features/blog/server/posts"

const index = readPostIndex()
const render = (mdx: string) =>
  renderPostContent(mdx, {
    locale: "tr",
    getImage: getPostImage,
    findPost: (slug) => index.get(slug)
  })

it("renders every post, so no component is unknown", async () => {
  const failed: string[] = []
  const demos = new Set<string>()

  for (const record of index.values()) {
    try {
      const { html } = await renderPostContent(readPostBody(record), {
        locale: record.locale,
        getImage: getPostImage,
        findPost: (slug) => index.get(slug)
      })
      for (const [, name = ""] of html.matchAll(/data-demo="([^"]+)"/g)) demos.add(name)
    } catch (error) {
      failed.push(`${record.slug}: ${String(error)}`)
    }
  }

  expect(failed).toEqual([])
  expect([...demos].sort()).toEqual([...DEMO_NAMES].sort())
  expect(Object.keys(DEMO_LOADERS).sort()).toEqual([...DEMO_NAMES].sort())
}, 60_000)

describe("renderPostContent", () => {
  it("colors code on the server with the theme's variables", async () => {
    const { html } = await render("```ts\nconst a = 1\n```")

    expect(html).toContain("var(--code-")
    expect(html).toContain("TypeScript")
  })

  it("turns an image on its own line into a figure and keeps one inside a sentence", async () => {
    const [src] = [...index.values()]
      .flatMap((record) => [...readPostBody(record).matchAll(/^!\[[^\]]*\]\((\/blog\/[^)\s]+)/gm)])
      .map(([, path]) => path)
    const alone = await render(`![Bir açıklama](${src})`)
    const inline = await render(`Metin ![Bir açıklama](${src}) sürüyor`)

    expect(alone.html).toMatch(/<figure[\s\S]*width="\d+"/)
    expect(alone.html).not.toContain("<p>")
    expect(inline.html).toContain("<p>")
    expect(inline.html).not.toContain("<figure")
  })

  it("puts a shape drawn with a styled div on a surface", async () => {
    const { html } = await render('<div style={{ width: "10px" }} />')

    expect(html).toMatch(/^<figure[^>]*><div style="width:10px"><\/div><\/figure>$/)
  })

  it("lists the headings, with the sources last", async () => {
    const { headings } = await render("## Neden\n\nMetin[^1]\n\n### Alt\n\n[^1]: Kaynak")

    expect(headings.map(({ level, text }) => [level, text])).toEqual([
      [2, "Neden"],
      [3, "Alt"],
      [2, "Kaynaklar"]
    ])
  })
})
