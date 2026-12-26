import { describe, expect, it } from "vitest"

import { parseFrontmatter } from "@/features/blog/helpers/parse-frontmatter"

describe("parseFrontmatter", () => {
  it("reads JSON values, with colons and quotes inside them", () => {
    const source = `---\ntitle: "State of JS: \\"2026\\""\ntags: ["CSS"]\nfeatured_rank: null\n---\n\nText\n---\n`

    expect(parseFrontmatter(source)).toEqual({
      title: 'State of JS: "2026"',
      tags: ["CSS"],
      featured_rank: null
    })
  })

  it("reads a description with quotes, apostrophes and a colon", () => {
    const source = `---\ndescription: "CSS'ten GitHub’a: \\"tek\\" 'hook'"\n---\n`

    expect(parseFrontmatter(source)).toEqual({
      description: `CSS'ten GitHub’a: "tek" 'hook'`
    })
  })

  it("rejects a file without frontmatter", () => {
    expect(() => parseFrontmatter("# Title")).toThrow("no frontmatter")
  })
})
