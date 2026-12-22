import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MilestoneList } from "@/features/milestones/components/MilestoneList"
import { getMilestones } from "@/features/milestones/constants/milestones.constants"
import * as m from "@/paraglide/messages.js"

describe("MilestoneList", () => {
  it("tells the story from the oldest stop to the newest", () => {
    render(<MilestoneList />)

    const titles = screen.getAllByRole("heading", { level: 2 }).map((title) => title.textContent)
    const years = getMilestones().map(({ year }) => year)

    expect(titles[0]).toBe(m.journey_birth_title())
    expect(titles.at(-1)).toContain(m.journey_virastack_title())
    expect(years).toEqual([...years].sort((a, b) => a - b))
  })

  it("shows the year of every stop and ends today", () => {
    const { container } = render(<MilestoneList />)

    const signs = [...container.querySelectorAll("time")].map((sign) => sign.textContent)

    expect(signs).toEqual(getMilestones().map(({ year }) => String(year)))
    expect(screen.getByText(m.journey_today())).toBeInTheDocument()
  })

  it("describes the photos and leaves the drawings out for screen readers", () => {
    render(<MilestoneList />)

    const photos = getMilestones().filter(({ visual }) => "photo" in visual)

    expect(screen.getAllByRole("img")).toHaveLength(photos.length)
  })

  it("loads only the first photo at once", () => {
    render(<MilestoneList />)

    const loading = screen.getAllByRole("img").map((photo) => photo.getAttribute("loading"))

    expect(loading).toEqual(["eager", "lazy", "lazy", "lazy"])
  })
})
