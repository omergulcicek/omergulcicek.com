import { screen, within } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SiteHeader } from "@/components/layout/SiteHeader"
import { renderWithProviders } from "@/test/render"

// The live avatar needs browser features that jsdom does not have.
vi.mock("portre/react", () => ({ Portre: () => null }))

describe("SiteHeader", () => {
  it("links the menu to the pages, without a prefix in Turkish", async () => {
    renderWithProviders(<SiteHeader />, { route: { path: "/{-$lang}" }, initialPath: "/" })

    const menu = await screen.findByRole("navigation", { name: "Ana menü" })
    const links = within(menu)
      .getAllByRole("link")
      .map((link) => [link.textContent, link.getAttribute("href")])
    expect(links).toEqual([
      ["Projeler", "/projects"],
      ["Blog", "/blog"],
      ["Hakkımda", "/about"]
    ])
  })

  it.each([
    ["/projects", "Projeler"],
    ["/blog", "Blog"],
    ["/about", "Hakkımda"]
  ])("marks only the current page's link on %s", async (path, label) => {
    renderWithProviders(<SiteHeader />, {
      route: { path: `/{-$lang}${path}` },
      initialPath: path
    })

    const menu = await screen.findByRole("navigation", { name: "Ana menü" })
    const current = within(menu).getAllByRole("link", { current: "page" })
    expect(current.map((link) => link.textContent)).toEqual([label])
  })

  it("keeps the page's link marked while a filter is in the URL", async () => {
    renderWithProviders(<SiteHeader />, {
      route: { path: "/{-$lang}/blog" },
      initialPath: "/blog",
      searchParams: "?tag=css"
    })

    const menu = await screen.findByRole("navigation", { name: "Ana menü" })
    expect(within(menu).getByRole("link", { current: "page" })).toHaveTextContent("Blog")
  })

  it("marks no menu link on the home page", async () => {
    renderWithProviders(<SiteHeader />, { route: { path: "/{-$lang}" }, initialPath: "/" })

    const menu = await screen.findByRole("navigation", { name: "Ana menü" })
    expect(within(menu).queryByRole("link", { current: "page" })).not.toBeInTheDocument()
  })

  it("names the link around the avatar", async () => {
    renderWithProviders(<SiteHeader />, { route: { path: "/{-$lang}/blog" }, initialPath: "/blog" })

    const home = await screen.findByRole("link", { name: "Ömer Gülçiçek, ana sayfa" })
    expect(home).toHaveAttribute("href", "/")
  })

  it("offers the same page in the other language", async () => {
    renderWithProviders(<SiteHeader />, {
      route: { path: "/{-$lang}/blog" },
      initialPath: "/blog",
      searchParams: "?tag=yapay-zeka"
    })

    const link = await screen.findByRole("link", { name: "EN, open this page in English" })
    expect(link).toHaveAttribute("href", "/en/blog")
    expect(link).toHaveAttribute("hreflang", "en")
  })
})
