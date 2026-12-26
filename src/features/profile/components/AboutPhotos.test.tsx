import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it } from "vitest"

import { AboutPhotos } from "@/features/profile/components/AboutPhotos"
import { ABOUT_PHOTOS } from "@/features/profile/constants/about-photos.constants"
import { renderWithProviders } from "@/test/render"

it("shows one photo at a time and returns to the first after the last", async () => {
  const user = userEvent.setup()
  renderWithProviders(<AboutPhotos />)
  const next = screen.getByRole("button", { name: "Sonraki fotoğraf" })

  for (const { place, alt } of [...ABOUT_PHOTOS, ...ABOUT_PHOTOS.slice(0, 1)]) {
    expect(screen.getByText(place())).toBeVisible()
    expect(screen.getAllByRole("img")).toEqual([screen.getByRole("img", { name: alt() })])
    await user.click(next)
  }
})
