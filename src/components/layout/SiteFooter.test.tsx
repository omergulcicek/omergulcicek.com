import { screen, within } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { SiteFooter } from "@/components/layout/SiteFooter"
import { baseLocale, overwriteGetLocale } from "@/paraglide/runtime.js"
import { renderWithProviders } from "@/test/render"

beforeEach(() => {
  // jsdom has no layout, so nothing scrolls into view.
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    }
  )
})

afterEach(() => {
  overwriteGetLocale(() => baseLocale)
  vi.unstubAllGlobals()
})

/** The label and address of every link in a group. */
function readLinks(groupLabel: string) {
  return within(screen.getByRole("list", { name: groupLabel }))
    .getAllByRole("link")
    .map((link) => [link.textContent, link.getAttribute("href")])
}

describe("SiteFooter", () => {
  it("credits the starter and groups the links in Turkish", async () => {
    renderWithProviders(<SiteFooter />, { route: { path: "/{-$lang}" }, initialPath: "/" })

    expect(await screen.findByRole("contentinfo")).toHaveTextContent(
      "ViraStack Start ile geliştirildi."
    )
    expect(readLinks("Kişisel")).toEqual([
      ["Deneyimler", "/experiences"],
      ["Notlar", "/notes"],
      ["Kitaplık", "/library"],
      ["Film ve diziler", "/films"],
      ["Yolculuk", "/journey"],
      ["Kullandıklarım", "/uses"]
    ])
    expect(readLinks("Kaynaklar")).toEqual([
      ["Yer imleri", "/bookmarks"],
      ["RSS", "/feed.xml"],
      ["llms.txt", "/llms.txt"],
      ["Kaynak kod", "https://github.com/omergulcicek/omergulcicek.com"]
    ])
  })

  it("groups the links in English", async () => {
    overwriteGetLocale(() => "en")
    renderWithProviders(<SiteFooter />, { route: { path: "/{-$lang}" }, initialPath: "/en" })

    expect(await screen.findByRole("contentinfo")).toHaveTextContent("Built with ViraStack Start.")
    expect(readLinks("Personal")).toEqual([
      ["Experience", "/en/experiences"],
      ["Notes", "/en/notes"],
      ["Library", "/en/library"],
      ["Films and series", "/en/films"],
      ["Journey", "/en/journey"],
      ["Uses", "/en/uses"]
    ])
    expect(readLinks("Resources")).toEqual([
      ["Bookmarks", "/en/bookmarks"],
      ["RSS", "/en/feed.xml"],
      ["llms.txt", "/llms.txt"],
      ["Source code", "https://github.com/omergulcicek/omergulcicek.com"]
    ])
  })

  it("marks only the current page's link", async () => {
    renderWithProviders(<SiteFooter />, {
      route: { path: "/{-$lang}/notes" },
      initialPath: "/notes"
    })

    const current = await screen.findAllByRole("link", { current: "page" })
    expect(current.map((link) => link.textContent)).toEqual(["Notlar"])
  })
})
