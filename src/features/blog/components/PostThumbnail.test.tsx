import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, expect, it, vi } from "vitest"

import { PostThumbnail } from "@/features/blog/components/PostThumbnail"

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
    <a href="/post">
      <PostThumbnail>
        <title>Drawing</title>
      </PostThumbnail>
      Post
    </a>
  )
  const row = screen.getByRole("link")
  const frame = row.firstElementChild

  await user.hover(row)
  await user.unhover(row)
  expect(frame).toHaveAttribute("data-playing")
  await user.hover(row)
  expect(start).toHaveBeenCalledTimes(1)

  end()
  await waitFor(() => expect(frame).not.toHaveAttribute("data-playing"))
  await user.unhover(row)
  await user.hover(row)
  expect(start).toHaveBeenCalledTimes(2)
})
