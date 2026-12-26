import { screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { AllBookmarks } from "@/features/bookmarks/components/AllBookmarks"
import { bookmarksSearchSchema } from "@/features/bookmarks/schemas/bookmark.schema"
import { renderWithProviders } from "@/test/render"

const renderPage = (searchParams = "") =>
  renderWithProviders(<AllBookmarks />, {
    route: { path: "/{-$lang}/bookmarks", validateSearch: bookmarksSearchSchema },
    initialPath: "/bookmarks",
    searchParams
  })

const getHeadings = () => screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)

it("shows only the category in the URL", async () => {
  renderPage("?category=blogs")

  expect(await screen.findByRole("status")).toHaveTextContent("20 bağlantı")
  expect(getHeadings()).toEqual(["Bloglar"])
  expect(screen.getByRole("link", { current: "page" })).toHaveTextContent("Bloglar 20")
})

it("shows every category for an unknown one", async () => {
  renderPage("?category=unknown")

  expect(await screen.findByRole("status")).toHaveTextContent("113 bağlantı")
  expect(getHeadings()).toEqual(["Bloglar", "Paketler", "Siteler"])
  expect(screen.getByRole("link", { current: "page" })).toHaveTextContent("Tümü")
})
