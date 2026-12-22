import { screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { AboutMe } from "@/features/profile/components/AboutMe"
import { renderWithProviders } from "@/test/render"

it("leads to the pages and profiles its texts name", async () => {
  renderWithProviders(<AboutMe />, { route: { path: "/{-$lang}/about" }, initialPath: "/about" })
  await screen.findByRole("heading", { level: 1 })

  const links = screen
    .getAllByRole("link")
    .map((link) => [link.textContent, link.getAttribute("href")])
  expect(links).toEqual([
    ["deneyimler", "/experiences"],
    ["Instagram'da", expect.stringContaining("instagram.com")],
    ["kitaplığımın", "/library"],
    ["chess.com'da", expect.stringContaining("chess.com")]
  ])
})
