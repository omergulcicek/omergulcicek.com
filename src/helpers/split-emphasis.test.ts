import { describe, expect, it } from "vitest"

import { splitEmphasis, stripEmphasis } from "@/helpers/split-emphasis"

describe("splitEmphasis", () => {
  it("marks the parts between asterisks", () => {
    expect(splitEmphasis("Ben *yazılımcıyım*.")).toEqual([
      { text: "Ben ", emphasized: false },
      { text: "yazılımcıyım", emphasized: true },
      { text: ".", emphasized: false }
    ])
  })

  it("adds no empty part when the message starts with an emphasis", () => {
    expect(splitEmphasis("*React* ile")).toEqual([
      { text: "React", emphasized: true },
      { text: " ile", emphasized: false }
    ])
  })
})

describe("stripEmphasis", () => {
  it("keeps the words and drops the asterisks", () => {
    expect(stripEmphasis("*React* ve *CSS* ile")).toBe("React ve CSS ile")
  })

  it("leaves a message without emphasis as it is", () => {
    expect(stripEmphasis("Düz metin.")).toBe("Düz metin.")
  })
})
