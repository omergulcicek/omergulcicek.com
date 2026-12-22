import { expect, it } from "vitest"

import { getLegacyRedirect } from "@/helpers/get-legacy-redirect"

const resolve = (path: string) => getLegacyRedirect(new URL(path, "https://omergulcicek.com"))

it.each([
  ["/setup", "/uses"],
  ["/en/workspace", "/en/uses"],
  ["/stack/", "/uses"],
  ["/services?ref=x", "/about?ref=x"],
  ["/brand", "/about"],
  ["/en/brand", "/en/about"],
  ["/virastack", "https://virastack.com"],
  ["/en/virastack", "https://virastack.com"],
  ["/notlar", "/notes"],
  ["/tr/notlar", "/notes"],
  ["/tr/setup", "/uses"],
  ["/en/notlar/apex", "/en/notes/apex"],
  ["/notlar/apex.md", "/notes/apex.md"],
  ["/notlar/feed.xml", "/notes/feed.xml"],
  ["/en/notlar/feed.xml", "/notes/feed.xml"],
  ["/en/notes/feed.xml", "/notes/feed.xml"],
  ["/og/tr", "/og/tr.png"],
  ["/og/en/blog/what-is-ui-sdk", "/og/en/blog/what-is-ui-sdk.png"]
])("moves %s to %s", (from, to) => expect(resolve(from)).toBe(to))

it.each(["/", "/en", "/uses", "/notes/feed.xml", "/notes/setup", "/entry", "/og/tr.png"])(
  "leaves %s alone",
  (path) => expect(resolve(path)).toBeNull()
)

it("never sends a moved address on to another one", () => {
  for (const path of ["/setup", "/services", "/notlar/apex", "/en/notlar/feed.xml", "/og/tr"]) {
    expect(resolve(resolve(path) ?? "")).toBeNull()
  }
})
