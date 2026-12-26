import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { PostProject } from "@/features/blog/components/post/PostProject"

it("leads to the site in the post's language and asks for a star", () => {
  render(<PostProject id="start" locale="tr" />)

  expect(screen.getByRole("link", { name: "Siteyi aç" })).toHaveAttribute(
    "href",
    "https://virastack.com/tr/start"
  )
  expect(screen.getByRole("link", { name: "GitHub'da yıldız ver" })).toHaveAttribute(
    "href",
    "https://github.com/virastack/start"
  )
})

it("asks for a star on every project, the organization included", () => {
  render(<PostProject id="virastack" locale="en" />)

  expect(screen.getByRole("link", { name: "Star on GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/virastack"
  )
})

it("shows only GitHub for a project without a site", () => {
  render(<PostProject id="reading-time" locale="tr" />)

  expect(screen.getAllByRole("link")).toHaveLength(1)
})
