import { screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ArchivedProjects } from "@/features/projects/components/ArchivedProjects"
import { renderWithProviders } from "@/test/render"

describe("ArchivedProjects", () => {
  it("links each card to its repository in a new tab, in the given order", () => {
    renderWithProviders(<ArchivedProjects />)

    const links = within(screen.getByRole("region", { name: "Arşiv" })).getAllByRole("link")
    expect(links.map((link) => link.getAttribute("href"))).toEqual(
      ["react", "turkuaz", "turkcedokuman.com", "react-router", "es6", "gulp"].map(
        (repo) => `https://github.com/omergulcicek/${repo}`
      )
    )
    for (const link of links) expect(link).toHaveAttribute("target", "_blank")
  })

  it("reads the star count with its unit", () => {
    renderWithProviders(<ArchivedProjects />)

    expect(screen.getByRole("link", { name: /^React Türkçe çeviri.*535 yıldız$/ })).toBeVisible()
  })
})
