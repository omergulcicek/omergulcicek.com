import { describe, expect, it } from "vitest"

import { cardAt, SCENE, searchAt } from "@/features/projects/helpers/gitscout-timeline"

const times = Array.from({ length: Math.round(SCENE.end * 100) + 1 }, (_, index) => index / 100)

describe("gitscout timeline", () => {
  it("starts with the search bar and no card", () => {
    expect(cardAt(0).opacity).toBe(0)
    expect(searchAt(0)).toEqual({ press: 0, leave: 0 })
  })

  it("ends on the real card, gold, at rest and facing the reader", () => {
    const card = cardAt(SCENE.end)

    expect(card).toMatchObject({ tier: "gold", rating: 80, stats: [89, 78, 70, 70, 83, 85] })
    expect(card.opacity).toBe(1)
    expect(card.scale).toBeCloseTo(1)
    expect(Math.abs(card.rotateX)).toBeCloseTo(0)
    expect(Math.abs(card.rotateY)).toBeCloseTo(0)
  })

  it("never counts down and changes tier exactly at 65 and 75", () => {
    const cards = times.map(cardAt)

    cards.forEach((card, index) => {
      expect(card.rating).toBeGreaterThanOrEqual(cards[index - 1]?.rating ?? 0)
      expect(card.tier).toBe(card.rating >= 75 ? "gold" : card.rating >= 65 ? "silver" : "bronze")
    })
  })

  it("wipes to gold as it wipes to silver, after silver has been seen whole", () => {
    const cards = times.map(cardAt)
    const wholeSilver = cards.filter((card) => card.silverWipe === 1 && card.goldWipe === 0)

    expect(wholeSilver.length / 100).toBeGreaterThan(0.4)
    expect(cardAt(SCENE.end)).toMatchObject({ silverWipe: 1, goldWipe: 1 })
  })

  it("keeps facing the reader the whole time", () => {
    for (const card of times.map(cardAt)) expect(Math.abs(card.rotateY)).toBeLessThan(10)
  })
})
