import { act, render } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { BlogStrip } from "@/features/blog/components/BlogStrip"
import { NotesStrip } from "@/features/blog/components/NotesStrip"

let report: (entries: { isIntersecting: boolean }[]) => void

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: typeof report) {
        report = callback
      }
      observe() {}
      disconnect() {}
    }
  )
})

afterEach(() => vi.unstubAllGlobals())

it.each([
  ["blog", BlogStrip],
  ["notes", NotesStrip]
])("keeps the %s strip out of the accessibility tree and free of text", (_, Strip) => {
  const { container } = render(<Strip />)

  expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true")
  expect(container).toHaveTextContent("")
})

it("waits only while it is off the screen", () => {
  const { container } = render(<BlogStrip />)
  const strip = container.firstElementChild
  expect(strip).toHaveAttribute("data-offscreen", "false")

  act(() => report([{ isIntersecting: false }]))
  expect(strip).toHaveAttribute("data-offscreen", "true")

  act(() => report([{ isIntersecting: false }, { isIntersecting: true }]))
  expect(strip).toHaveAttribute("data-offscreen", "false")
})
