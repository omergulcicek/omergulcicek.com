import type { ComponentProps } from "react"

import { screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"

import { PostList } from "@/features/blog/components/PostList"
import { baseLocale, overwriteGetLocale } from "@/paraglide/runtime.js"
import { renderWithProviders } from "@/test/render"

afterEach(() => overwriteGetLocale(() => baseLocale))

const post = {
  slug: "a",
  title: "Title",
  publishedAt: "2026-12-01T09:00:00+00:00",
  tags: [],
  featuredRank: null
}

/** The rows are router links, so the list needs a route around it. Content appears async. */
const renderList = async (props: ComponentProps<typeof PostList>) => {
  renderWithProviders(<PostList {...props} />, { route: { path: "/" } })
  await screen.findByRole("list")
}

it("shows the summary between the title and the date", async () => {
  await renderList({ posts: [{ ...post, summary: "Summary" }] })

  expect(screen.getByRole("link")).toHaveTextContent(/^Title\s*Summary\s*1 /)
})

it("leaves no empty element when a post has no summary", async () => {
  await renderList({
    posts: [
      { ...post, summary: "" },
      { ...post, slug: "b" }
    ]
  })

  for (const link of screen.getAllByRole("link")) expect(link.children).toHaveLength(2)
})

it.each([
  ["blog", "tr", "/blog/a", null],
  ["blog", "en", "/en/blog/a", null],
  ["notes", "tr", "/notes/a", null],
  ["notes", "en", "/notes/a", "tr"]
] as const)("links %s posts in %s to %s", async (category, locale, path, lang) => {
  overwriteGetLocale(() => locale)
  await renderList({ posts: [{ ...post, summary: "Summary" }], category })

  expect(screen.getByRole("link")).toHaveAttribute("href", path)
  for (const text of ["Title", "Summary"]) {
    expect(screen.getByText(text).getAttribute("lang")).toBe(lang)
  }
  expect(screen.getByRole("time")).not.toHaveAttribute("lang")
})

it("shows a drawing only on the rows that have one, hidden from the link's name", async () => {
  await renderList({
    posts: [post, { ...post, slug: "b", title: "Other" }],
    thumbnails: { a: <title>Drawing</title> }
  })

  const withDrawing = screen.getByRole("link", { name: /^Title\s*1 / })
  expect(withDrawing.querySelector("svg")).toBeInTheDocument()
  expect(screen.getByRole("link", { name: /^Other/ }).children).toHaveLength(2)
})

it("marks a draft and opens its page without a date", async () => {
  await renderList({ posts: [{ ...post, isDraft: true }], category: "notes" })

  expect(screen.getByText("Taslak")).toBeInTheDocument()
  expect(screen.getByRole("link")).toHaveAttribute("href", "/notes/a")
  expect(screen.queryByRole("time")).not.toBeInTheDocument()
})
