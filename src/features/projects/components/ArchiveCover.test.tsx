import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, expect, it, vi } from "vitest"

import { ArchiveCover } from "@/features/projects/components/ArchiveCover"

const originalGetAnimations = Element.prototype.getAnimations

afterEach(() => {
  Element.prototype.getAnimations = originalGetAnimations
})

it("lets a running animation end before a new hover can start it again", async () => {
  let end = () => {}
  const finished = new Promise<void>((resolve) => {
    end = resolve
  })
  // jsdom has no animations. One call means one start.
  const start = vi.fn(() => [{ finished } as unknown as Animation])
  Element.prototype.getAnimations = start

  const user = userEvent.setup()
  render(
    <a href="/project">
      <ArchiveCover tint="#f7df1e">
        <title>Drawing</title>
      </ArchiveCover>
      Project
    </a>
  )
  const card = screen.getByRole("link")
  const frame = card.firstElementChild

  await user.hover(card)
  await user.unhover(card)
  expect(frame).toHaveAttribute("data-playing")
  await user.hover(card)
  expect(start).toHaveBeenCalledTimes(1)

  end()
  await waitFor(() => expect(frame).not.toHaveAttribute("data-playing"))
  await user.unhover(card)
  await user.hover(card)
  expect(start).toHaveBeenCalledTimes(2)
})
