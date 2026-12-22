import { expect, it } from "vitest"

import { resolveFragment } from "@/features/blog/helpers/resolve-fragment"

const headings = [{ id: "2020-nin-ozeti" }, { id: "sonuc" }]

it.each([
  ["#sonuc", "#sonuc"],
  ["#2020nin-ozeti", "#2020-nin-ozeti"],
  ["#yok", "#yok"],
  ["/blog#2020nin-ozeti", "/blog#2020nin-ozeti"]
])("points %s at %s", (href, expected) => expect(resolveFragment(href, headings)).toBe(expected))
