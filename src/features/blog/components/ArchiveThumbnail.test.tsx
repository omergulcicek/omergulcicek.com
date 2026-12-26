import { act, render, waitFor } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"

import { ArchiveThumbnail } from "@/features/blog/components/ArchiveThumbnail"

afterEach(() => {
  vi.unstubAllGlobals()
})

it("draws only after its row comes near the screen", async () => {
  let approach = (_isIntersecting: boolean) => {}
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        approach = (isIntersecting) => callback([{ isIntersecting }])
      }
      observe() {}
      disconnect() {}
    }
  )
  const { container } = render(
    <svg>
      <ArchiveThumbnail slug="position-sticky" />
    </svg>
  )

  act(() => approach(false))
  expect(container.querySelector(".sticky-bar-thumbnail")).toBeNull()

  act(() => approach(true))
  // All the drawings load at once, which takes a while on a busy computer.
  await waitFor(
    () => expect(container.querySelector(".sticky-bar-thumbnail")).toBeInTheDocument(),
    { timeout: 4000 }
  )
})
