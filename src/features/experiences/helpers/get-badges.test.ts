import { describe, expect, it } from "vitest"

import { getExperiences } from "@/features/experiences/constants/experiences.constants"
import { getBadges } from "@/features/experiences/helpers/get-badges"

describe("getBadges", () => {
  const experiences = getExperiences()
  const badges = getBadges(experiences)
  const upper = badges.filter(({ lanyard }) => lanyard < 100)
  const lower = badges.filter(({ lanyard }) => lanyard > 100)

  it("fills the upper row with the first five roles and the lower one with the rest", () => {
    expect(upper.map(({ id }) => id)).toEqual([
      "ziraat",
      "turkcell",
      "akinon",
      "hangikredi",
      "kodluyoruz"
    ])
    expect(lower.map(({ id }) => id)).toEqual([
      "gordion",
      "alisgidis",
      "machinarium",
      "open-source"
    ])
  })

  it("keeps the years in order from left to right in both rows", () => {
    expect(upper.map(({ year }) => year)).toEqual(["2017", "2018", "2019", "2020", "2020"])
    expect(lower.map(({ year }) => year)).toEqual(["2022", "2024", "2025", "2025"])
  })

  it("says since when only on the badge of the role that goes on", () => {
    expect(badges.filter(({ since }) => since).map(({ id }) => id)).toEqual(["open-source"])
    expect(experiences.filter(({ endDate }) => !endDate).map(({ id }) => id)).toEqual([
      "open-source"
    ])
  })

  it("hangs the lower cards between the upper ones, with the same margin on both sides", () => {
    expect(upper.map(({ x }) => x)).toEqual([64, 192, 320, 448, 576])
    expect(lower.map(({ x }) => x)).toEqual([128, 256, 384, 512])
  })

  it("hangs the lower cards below the upper ones", () => {
    const longest = Math.max(...upper.map(({ lanyard }) => lanyard))
    const shortest = Math.min(...lower.map(({ lanyard }) => lanyard))
    // A card reaches 118 below its clip.
    expect(shortest - longest).toBeGreaterThan(118)
  })

  it("works with a single experience", () => {
    expect(getBadges(experiences.slice(0, 1))).toMatchObject([{ x: 64, level: 0 }])
  })
})
