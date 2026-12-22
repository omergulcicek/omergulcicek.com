import { act, fireEvent, screen, within } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { ProjectList } from "@/features/projects/components/ProjectList"
import { ALL_PROJECTS } from "@/features/projects/constants/projects.constants"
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
    // Gitscout takes 4600 ms, then half a second passes: it is Takvim's turn.
    wait(4299)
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
    wait(4600)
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
  it("adds the newer projects after the featured projects", () => {
    renderWithProviders(<ProjectList projects={ALL_PROJECTS} titleAs="h2" />)

    const titles = screen.getAllByRole("heading", { level: 2 }).map((title) => title.textContent)
    expect(titles).toEqual([
      expect.stringMatching(/^Gitscout/),
      expect.stringMatching(/^ViraStack/),
      expect.stringMatching(/^Takvim/),
      expect.stringMatching(/^Pokémon/),
      expect.stringMatching(/^Arasta/),
      expect.stringMatching(/^Readme Manual/)
    ])
  })

  it("gives every third card the full width, and a last one that would stand alone in its row", () => {
    const wideCards = (projects: typeof ALL_PROJECTS) => {
      const { unmount } = renderWithProviders(<ProjectList projects={projects} />)
      const wide = screen
        .getAllByRole("listitem")
        .flatMap((item, index) => (item.className.includes("col-span-2") ? [index] : []))
      unmount()
      return wide
    }

    expect(wideCards(ALL_PROJECTS.slice(0, 6))).toEqual([0, 3])
    expect(wideCards(ALL_PROJECTS.slice(0, 5))).toEqual([0, 3, 4])
    expect(wideCards(ALL_PROJECTS.slice(0, 3))).toEqual([0])
  })

  it("links the new projects to their repositories", () => {
    renderWithProviders(<ProjectList projects={ALL_PROJECTS} />)

    expect(
      cards()
        .slice(3)
        .map((link) => link.getAttribute("href"))
    ).toEqual([
      "https://github.com/omergulcicek/pokemon",
      "https://github.com/omergulcicek/arasta",
      "https://github.com/omergulcicek/readme-manual"
    ])
  })

  it("plays the new covers in turn and starts them over on hover", () => {
    renderWithProviders(<ProjectList projects={ALL_PROJECTS} />)
    wait(OPENING_DELAY_MS)
    scrollIntoView([4, 5])
    const arasta = screen.getByRole("link", { name: /^Arasta/ })
    const manual = screen.getByRole("link", { name: /^Readme Manual/ })
    expect(arasta).toHaveAttribute("data-playing", "true")

    // Arasta takes 2300 ms, then half a second passes.
    wait(2799)
    expect(manual).toHaveAttribute("data-playing", "false")
    wait(1)
    expect(manual).toHaveAttribute("data-playing", "true")

    fireEvent.pointerEnter(arasta, { pointerType: "mouse" })
    expect(arasta).toHaveAttribute("data-playing", "false")
    wait(850)
    expect(arasta).toHaveAttribute("data-playing", "true")
  })
})
