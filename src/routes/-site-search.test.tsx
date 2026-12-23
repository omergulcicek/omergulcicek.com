import { fireEvent, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { SiteSearch } from "@/routes/-SiteSearch"
import { renderWithProviders } from "@/test/render"

const post = { tags: ["CSS"], publishedAt: "2026-11-11T00:00:00Z", featuredRank: null }

vi.mock("@/features/blog/api/posts.functions", () => ({
  getPosts: ({ data }: { data: { category: string } }) =>
    Promise.resolve(
      data.category === "blog"
        ? [{ ...post, slug: "design-token", title: "Design Token Mimarisi", summary: "Temalar" }]
        : [{ ...post, slug: "apex", title: "Apex", summary: "Film" }]
    )
}))

async function openSearch() {
  const user = userEvent.setup()
  const view = renderWithProviders(<SiteSearch />, {
    route: { path: "/{-$lang}/$" },
    initialPath: "/blog"
  })
  await user.click(await screen.findByRole("button", { name: "Sitede ara" }))
  const input = await screen.findByRole("combobox", {}, { timeout: 10_000 })
  return { user, input, ...view }
}

/** The whole query at once: a key at a time is slow while the computer is busy. */
const search = (input: HTMLElement, value: string) => fireEvent.change(input, { target: { value } })

const options = () => screen.queryAllByRole("option").map((option) => option.textContent)

beforeEach(() => {
  // jsdom has neither.
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  )
  Element.prototype.scrollIntoView = () => {}
  Element.prototype.scrollTo = () => {}
})

describe("SiteSearch", () => {
  it("lists the pages first and opens the chosen one with Enter", async () => {
    const { user, input, history } = await openSearch()
    expect(options()).toHaveLength(11)

    search(input, "deneyim")
    expect(options()[0]).toBe("Deneyimler")
    await user.keyboard("{Enter}")

    await waitFor(() => expect(history.location.pathname).toBe("/experiences"))
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("finds posts, notes, books, films, projects and bookmarks", async () => {
    const { input } = await openSearch()

    for (const [query, group] of [
      ["design token", "Blog"],
      ["apex", "Notlar"],
      ["halil inalcik", "Kitaplık"],
      ["leyla ile mecnun", "Film ve diziler"],
      ["turkuaz", "Projeler"],
      ["smashing", "Yer imleri"],
      ["logitech", "Kullandıklarım"],
      ["askerlik", "Yolculuk"],
      ["linkedin", "İletişim"]
    ] as const) {
      search(input, query)
      expect(await screen.findByRole("group", { name: new RegExp(`^${group}`) })).toBeVisible()
    }
  })

  it("opens another site in a new tab", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null)
    const { user, input } = await openSearch()

    search(input, "gitscout github profil")
    const projects = await screen.findByRole("group", { name: /^Projeler/ })
    await user.click(within(projects).getByRole("option", { name: /^Gitscout/ }))
    expect(open).toHaveBeenCalledWith("https://gitscout.io", "_blank", "noopener,noreferrer")
  })

  it("says so when nothing matches", async () => {
    const { input } = await openSearch()
    search(input, "zzzz")
    expect(screen.getByText("Sonuç yok.")).toBeInTheDocument()
  })
})
