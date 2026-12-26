import { describe, expect, it } from "vitest"

import { skylineAt } from "@/features/projects/helpers/gitscout-skyline"

describe("gitscout skyline", () => {
  it("starts flat, with the mascot on the ground", () => {
    const { relief, mascotDrop } = skylineAt(0)

    expect(new Set(relief.match(/V[\d.]+/g))).toEqual(new Set(["V308"]))
    expect(mascotDrop).toBeCloseTo((15 * 320) / 52)
  })

  it("ends on the real year, with the mascot on the busiest week", () => {
    const { relief, mascotDrop } = skylineAt(1)

    expect(relief.match(/V[\d.]+/g)).toHaveLength(52)
    expect(relief).toContain("V215.69")
    expect(mascotDrop).toBe(0)
  })

  it("never sinks on the way up", () => {
    const drops = Array.from({ length: 101 }, (_, index) => skylineAt(index / 100).mascotDrop)

    drops.forEach((drop, index) => expect(drop).toBeLessThanOrEqual(drops[index - 1] ?? Infinity))
  })
})
