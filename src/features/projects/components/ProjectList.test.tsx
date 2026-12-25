import { act, fireEvent, screen, within } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { ProjectList } from "@/features/projects/components/ProjectList"
import { FEATURED_PROJECTS } from "@/features/projects/constants/projects.constants"
import { renderWithProviders } from "@/test/render"

let scrollIntoView: (indexes: number[]) => void

/** jsdom has no layout, so the test says which covers are on screen. */
class FakeIntersectionObserver {
  targets: Element[] = []

  constructor(callback: IntersectionObserverCallback) {
    scrollIntoView = (indexes) =>
      act(() =>
        callback(
          indexes.map(
            (index) =>
              ({ target: this.targets[index], isIntersecting: true }) as IntersectionObserverEntry
          ),
          this as unknown as IntersectionObserver
        )
      )
  }

  observe(target: Element) {
    this.targets.push(target)
  }
  unobserve() {}
  disconnect() {}
}

const cards = () => within(screen.getByRole("list")).getAllByRole("link")
const playing = () => cards().map((link) => link.getAttribute("data-playing") === "true")
const OPENING_DELAY_MS = 1750
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms))

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver)
  // jsdom has no media queries either: motion is allowed.
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: () => {},
    removeEventListener: () => {}
  }))
  // jsdom has no canvas; without one the Gitscout scene stays on its first frame.
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe("ProjectList", () => {
  it("lists Gitscout first, then ViraStack and Takvim, each linking to its site", () => {
    renderWithProviders(<ProjectList />)

    expect(cards().map((link) => link.getAttribute("href"))).toEqual([
      "https://gitscout.io",
      "https://virastack.com",
      "https://takvim.omergulcicek.com"
    ])
  })

  it("shows only the three featured projects by default", () => {
    renderWithProviders(<ProjectList />)

    expect(within(screen.getByRole("list")).getAllByRole("listitem")).toHaveLength(3)
  })

  it("keeps the drawn covers out of the link names", () => {
    renderWithProviders(<ProjectList />)

    expect(screen.getByRole("link", { name: /^ViraStack/ })).toBeInTheDocument()
    expect(screen.queryByRole("link", { name: /Academy/ })).not.toBeInTheDocument()
  })

  it("leaves the first moments of the page to the hero", () => {
    renderWithProviders(<ProjectList />)
    scrollIntoView([0])

    wait(OPENING_DELAY_MS - 1)
    expect(playing()).toEqual([false, false, false])
    wait(1)
    expect(playing()).toEqual([true, false, false])
  })

  it("plays a cover at once when it is reached after the opening delay", () => {
    renderWithProviders(<ProjectList />)
    wait(OPENING_DELAY_MS)
    expect(playing()).toEqual([false, false, false])

    scrollIntoView([0])
    expect(playing()).toEqual([true, false, false])
  })

  it("plays covers that are visible together one after the other", () => {
    renderWithProviders(<ProjectList />)
    wait(OPENING_DELAY_MS)
    expect(playing()).toEqual([false, false, false])

    scrollIntoView([1, 2])
    expect(playing()).toEqual([false, true, false])

    // ViraStack takes 800 ms, then half a second passes.
    wait(1299)
    expect(playing()).toEqual([false, true, false])
    wait(1)
    expect(playing()).toEqual([false, true, true])
  })

  it("plays a waiting cover at once on hover and skips it in the sequence", () => {
    renderWithProviders(<ProjectList />)
    scrollIntoView([0, 1, 2])
    wait(OPENING_DELAY_MS)
    expect(playing()).toEqual([true, false, false])
    const virastack = screen.getByRole("link", { name: /^ViraStack/ })

    fireEvent.pointerEnter(virastack, { pointerType: "touch" })
    expect(playing()).toEqual([true, false, false])
    fireEvent.pointerEnter(virastack, { pointerType: "mouse" })
    expect(playing()).toEqual([true, true, false])

    wait(800)
    expect(virastack).toHaveAttribute("data-resting", "true")
    // Gitscout takes 6200 ms, then half a second passes: it is Takvim's turn.
    wait(5899)
    expect(playing()).toEqual([true, true, false])
    wait(1)
    expect(playing()).toEqual([true, true, true])
    expect(virastack).toHaveAttribute("data-resting", "true")
  })

  it("plays a hovered cover before the opening delay is over", () => {
    renderWithProviders(<ProjectList />)

    fireEvent.pointerEnter(screen.getByRole("link", { name: /^Takvim/ }), { pointerType: "mouse" })
    expect(playing()).toEqual([false, false, true])
  })

  it("starts a finished cover over on hover, but not mid-play or on touch", () => {
    renderWithProviders(<ProjectList />)
    wait(OPENING_DELAY_MS)
    scrollIntoView([0])
    const gitscout = screen.getByRole("link", { name: /^Gitscout/ })

    // Still playing: a hover must not cut it short.
    fireEvent.pointerEnter(gitscout, { pointerType: "mouse" })
    expect(playing()[0]).toBe(true)

    expect(gitscout).toHaveAttribute("data-resting", "false")
    wait(6200)
    expect(gitscout).toHaveAttribute("data-resting", "true")
    fireEvent.pointerEnter(gitscout, { pointerType: "touch" })
    expect(playing()[0]).toBe(true)

    fireEvent.pointerEnter(gitscout, { pointerType: "mouse" })
    expect(playing()[0]).toBe(false)
    expect(gitscout).toHaveAttribute("data-resting", "false")
    wait(850)
    expect(playing()[0]).toBe(true)
  })
})

describe("ProjectList with every project", () => {
  it.each([
    ["shows the projects that are not public yet in development", true, 6],
    ["leaves them out of a build", false, 3]
  ])("%s", async (_, isDev, count) => {
    vi.stubEnv("DEV", isDev)
    vi.resetModules()
    const { ALL_PROJECTS } = await import("@/features/projects/constants/projects.constants")

    expect(ALL_PROJECTS.map(({ id }) => id)).toEqual(
      ["gitscout", "virastack", "calendar", "pokemon", "arasta", "readme-manual"].slice(0, count)
    )
  })

  it("gives every third card the full width, and a last one that would stand alone in its row", () => {
    const six = ["1", "2"].flatMap((round) =>
      FEATURED_PROJECTS.map((project) => ({ ...project, id: `${project.id}-${round}` }))
    )
    const wideCards = (count: number) => {
      const { unmount } = renderWithProviders(<ProjectList projects={six.slice(0, count)} />)
      const wide = screen
        .getAllByRole("listitem")
        .flatMap((item, index) => (item.className.includes("col-span-2") ? [index] : []))
      unmount()
      return wide
    }

    expect(wideCards(6)).toEqual([0, 3])
    expect(wideCards(5)).toEqual([0, 3, 4])
    expect(wideCards(3)).toEqual([0])
  })
})
