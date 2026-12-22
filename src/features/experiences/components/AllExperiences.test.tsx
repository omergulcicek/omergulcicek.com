import { render, screen, within } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { AllExperiences } from "@/features/experiences/components/AllExperiences"
import { getLocale, overwriteGetLocale } from "@/paraglide/runtime.js"

const originalGetLocale = getLocale

/** The cover watches whether it is on the screen, which jsdom cannot tell. */
class IntersectionObserverStub {
  observe() {}
  disconnect() {}
}

beforeEach(() => vi.stubGlobal("IntersectionObserver", IntersectionObserverStub))

afterEach(() => {
  vi.unstubAllGlobals()
  overwriteGetLocale(originalGetLocale)
})

/** The text of an element without the note for screen readers in its links. */
const textOf = ({ textContent }: Element) => textContent.replaceAll("(yeni sekmede açılır)", "")

const items = () => screen.getAllByRole("article")

describe("AllExperiences", () => {
  it("lists the recent companies from the newest to the oldest", () => {
    render(<AllExperiences />)

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Deneyimler")
    expect(screen.getAllByRole("heading", { level: 2 }).map(textOf)).toEqual([
      "Açık Kaynak · ViraStack · Gitscout",
      "Machinarium",
      "Fibabanka · Alışgidiş",
      "Gordion · Jolly",
      "HangiKredi",
      "Öncesi"
    ])
  })

  it("lists the early companies under their own heading, without a description", () => {
    render(<AllExperiences />)

    const earlier = within(screen.getByRole("region", { name: "Öncesi" }))
    expect(earlier.getAllByRole("article").map(textOf)).toEqual([
      "KodluyoruzTeknik Eğitmen & MentorAra 2020 - Şub 2021",
      "AkinonYazılım MühendisiHaz 2019 - Ağu 2020",
      "TurkcellYazılım MühendisiTem 2018 - May 2019",
      "Ziraat TeknolojiYazılım MühendisiEyl 2017 - Haz 2018"
    ])
    expect(earlier.getAllByRole("heading", { level: 3 }).map(textOf)).toEqual([
      "Kodluyoruz",
      "Akinon",
      "Turkcell",
      "Ziraat Teknoloji"
    ])
  })

  it("shows the role with its dates and marks the current one", () => {
    render(<AllExperiences />)

    const [current, previous] = items()
    expect(current).toHaveTextContent("Ara 2025 - Günümüz")
    expect(previous).toHaveTextContent("Yazılım Takım Lideri")
    expect(previous).toHaveTextContent("Ağu 2025 - Kas 2025")
  })

  it("links the companies to their own sites, except the one that closed", () => {
    render(<AllExperiences />)

    const links = screen.getAllByRole("link", { name: /yeni sekmede açılır/ })
    expect(links).toHaveLength(10)
    for (const link of links) expect(link).toHaveAttribute("target", "_blank")
    expect(screen.getByRole("link", { name: /^Gitscout/ })).toHaveAttribute(
      "href",
      "https://gitscout.io"
    )
    expect(screen.queryByRole("link", { name: /Alışgidiş/ })).not.toBeInTheDocument()
  })

  it("follows the locale", () => {
    overwriteGetLocale(() => "en")
    render(<AllExperiences />)

    const [current] = items()
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/^Experience$/)
    expect(current).toHaveTextContent("Dec 2025 - Present")
  })
})
