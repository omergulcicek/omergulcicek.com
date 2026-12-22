import { describe, expect, it } from "vitest"

import { deskPath, deskPoint, turnOnDesk } from "@/features/uses/helpers/desk-view"

describe("deskPoint", () => {
  it("puts nearer points lower and further from the center", () => {
    const far = deskPoint({ x: 10, z: 0 })
    const near = deskPoint({ x: 10, z: 30 })

    expect(near.y).toBeGreaterThan(far.y)
    expect(near.x).toBeGreaterThan(far.x)
  })

  it("puts higher points above lower ones, at the same place across", () => {
    const low = deskPoint({ x: 5, z: 10 })
    const high = deskPoint({ x: 5, z: 10, h: 4 })

    expect(high.y).toBeLessThan(low.y)
    expect(high.x).toBe(low.x)
  })
})

it("closes the path through its points", () => {
  expect(
    deskPath([
      { x: 0, z: 0 },
      { x: 10, z: 0 }
    ])
  ).toBe("M320 246L372 246Z")
})

it("turns the right side away from the viewer", () => {
  const turned = turnOnDesk({ x: 10, z: 0 }, { x: 0, z: 0 }, 90)

  expect(turned.x).toBeCloseTo(0)
  expect(turned.z).toBeCloseTo(-10)
})
