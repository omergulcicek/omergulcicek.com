import { screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { FeaturedProjects } from "@/features/projects/components/FeaturedProjects"
import { renderWithProviders } from "@/test/render"

beforeEach(() => {
  // jsdom has neither; the covers stay on their first frame.
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  )
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe("FeaturedProjects", () => {
  it("links to the projects page beside the title", async () => {
    renderWithProviders(<FeaturedProjects />, { route: { path: "/{-$lang}" }, initialPath: "/" })

    expect(await screen.findByRole("link", { name: "Tüm projeler" })).toHaveAttribute(
      "href",
      "/projects"
    )
  })
})
