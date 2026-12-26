import { screen, within } from "@testing-library/react"
import { beforeEach, expect, it, vi } from "vitest"

import { AllPosts } from "@/features/blog/components/AllPosts"
import { usePosts } from "@/features/blog/hooks/use-posts"
import { postsSearchSchema } from "@/features/blog/schemas/post.schema"
import { renderWithProviders } from "@/test/render"

vi.mock("@/features/blog/hooks/use-posts")

/** Forty posts: every one has CSS, half have React and one has HTML. */
const posts = Array.from({ length: 40 }, (_, index) => ({
  slug: `post-${index}`,
  title: `Post ${index}`,
  tags: ["CSS", ...(index % 2 ? ["React"] : []), ...(index === 39 ? ["HTML"] : [])],
  publishedAt: `${index < 30 ? 2026 : 2025}-06-01T09:00:00+00:00`,
  featuredRank: null
}))

const mockPosts = (data: typeof posts) =>
  vi.mocked(usePosts).mockReturnValue({ data } as unknown as ReturnType<typeof usePosts>)

const renderPage = (searchParams = "") =>
  renderWithProviders(<AllPosts category="blog" thumbnails={{}} />, {
    route: { path: "/{-$lang}/blog", validateSearch: postsSearchSchema },
    initialPath: "/blog",
    searchParams
  })

const findFilter = () => screen.findByRole("navigation", { name: "Yazıları etikete göre filtrele" })
const getCurrent = (filter: HTMLElement) =>
  within(filter)
    .getAllByRole("link", { current: "page" })
    .map((link) => link.textContent)
const getYears = () => screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)

beforeEach(() => mockPosts(posts))

it("links every filter to its own address and selects All at first", async () => {
  renderPage()
  const filter = await findFilter()

  expect(
    within(filter)
      .getAllByRole("link")
      .map((link) => [link.textContent, link.getAttribute("href")])
  ).toEqual([
    ["Tümü", "/blog"],
    ["CSS 40", "/blog?tag=css"],
    ["React 20", "/blog?tag=react"]
  ])
  expect(getCurrent(filter)).toEqual(["Tümü"])
  expect(getYears()).toEqual(["2026", "2025"])
})

it("filters by the tag in the URL and counts only the posts shown", async () => {
  renderPage("?tag=react")

  expect(getCurrent(await findFilter())).toEqual(["React 20"])
  expect(screen.getByRole("status")).toHaveTextContent("React: 20 yazı")
  expect(screen.getByText("15 yazı")).toBeInTheDocument()
})

it("shows a rare tag from the URL last and hides the years without it", async () => {
  renderPage("?tag=html")
  const filter = await findFilter()

  expect(getCurrent(filter)).toEqual(["HTML 1"])
  expect(within(filter).getAllByRole("link").at(-1)).toHaveTextContent("HTML 1")
  expect(getYears()).toEqual(["2025"])
})

it.each(["?tag=unknown", "?tag=", "?tag=5", '?tag=["css"]'])(
  "shows every post for %s",
  async (search) => {
    renderPage(search)

    expect(getCurrent(await findFilter())).toEqual(["Tümü"])
    expect(screen.getByRole("status")).toHaveTextContent("Tümü: 40 yazı")
  }
)

it("offers no filter on a short list unless one is on", async () => {
  mockPosts(posts.slice(0, 20))
  const { unmount } = renderPage()
  await screen.findByRole("heading", { level: 1 })
  expect(screen.queryByRole("navigation")).not.toBeInTheDocument()
  unmount()

  renderPage("?tag=react")
  const links = within(await findFilter()).getAllByRole("link")
  expect(links.map((link) => link.textContent)).toEqual(["Tümü", "React 10"])
})
