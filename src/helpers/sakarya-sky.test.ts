import { describe, expect, it } from "vitest"

import { formatSakaryaTime, getSakaryaSky } from "@/helpers/sakarya-sky"

const at = (iso: string) => Date.parse(`${iso}:00+03:00`)

describe("getSakaryaSky", () => {
  it("is day at noon and night at midnight all year", () => {
    for (const day of ["2026-06-21", "2026-12-21"]) {
      expect(getSakaryaSky(at(`${day}T12:30`)).isDay).toBe(true)
      expect(getSakaryaSky(at(`${day}T00:30`)).isDay).toBe(false)
    }
  })

  it("has short days in winter and long ones in summer", () => {
    expect(getSakaryaSky(at("2026-12-21T18:30")).isDay).toBe(false)
    expect(getSakaryaSky(at("2026-06-21T18:30")).isDay).toBe(true)
  })

  it("moves the moon on through midnight", () => {
    const before = getSakaryaSky(at("2026-12-21T23:50")).progress
    const after = getSakaryaSky(at("2026-12-22T00:10")).progress
    expect(after).toBeGreaterThan(before)
    expect(after).toBeLessThan(1)
  })
})

it("formats the time in Sakarya", () => {
  expect(formatSakaryaTime(Date.parse("2026-12-22T20:14:00Z"))).toBe("23:14")
})
