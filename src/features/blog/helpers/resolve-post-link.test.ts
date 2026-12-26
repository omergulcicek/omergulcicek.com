import { expect, it } from "vitest"

import { resolvePostLink } from "@/features/blog/helpers/resolve-post-link"
import type { PostAddress } from "@/features/blog/helpers/resolve-post-link"

const posts = new Map<string, PostAddress>([
  ["gitscout", { category: "blog", locale: "tr", translationSlug: "gitscout-en" }],
  ["gitscout-en", { category: "blog", locale: "en", translationSlug: "gitscout" }],
  ["japonizm", { category: "notes", locale: "tr", translationSlug: null }],
  ["virastack-start", { category: "blog", locale: "tr", translationSlug: null }]
])
const resolve = (href: string, locale: "tr" | "en" = "tr") =>
  resolvePostLink(href, locale, (slug) => posts.get(slug))

it.each([
  ["https://react.dev/learn", "https://react.dev/learn"],
  ["//cdn.example.com/a.js", "//cdn.example.com/a.js"],
  ["#neden", "#neden"],
  ["mailto:a@example.com", "mailto:a@example.com"]
])("leaves %s as it is", (href, expected) => expect(resolve(href)).toBe(expected))

it.each([
  ["https://omergulcicek.com/blog/gitscout", "/blog/gitscout"],
  ["https://www.omergulcicek.com/blog/gitscout/", "/blog/gitscout"],
  ["/blog/gitscout#neden", "/blog/gitscout#neden"],
  ["/omergulcicek_cv.pdf", "/omergulcicek_cv.pdf"]
])("opens %s on this site", (href, expected) => expect(resolve(href)).toBe(expected))

it("corrects the section of a post", () => {
  expect(resolve("/blog/japonizm")).toBe("/notes/japonizm")
})

it("goes straight to the post that replaced a retired one", () => {
  expect(resolve("/blog/nextjs-15-boilerplate")).toBe("/blog/virastack-start")
})

it("prefers the translation in the language of the post that links to it", () => {
  expect(resolve("/blog/gitscout", "en")).toBe("/en/blog/gitscout-en")
  expect(resolve("/en/blog/gitscout-en")).toBe("/blog/gitscout")
})

it("keeps a post without a translation in its own language", () => {
  expect(resolve("/notes/japonizm", "en")).toBe("/notes/japonizm")
})

it("turns the label of a tag into its slug", () => {
  expect(resolve("/blog?tag=Yapay%20Zek%C3%A2")).toBe("/blog?tag=yapay-zeka")
})

it("goes straight to the page that replaced a retired one", () => {
  expect(resolve("/services")).toBe("/about")
  expect(resolve("/services", "en")).toBe("/en/about")
})
