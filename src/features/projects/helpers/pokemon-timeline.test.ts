import { describe, expect, it } from "vitest"

import {
  POKEMON_SCENE,
  pokemonFrameAt,
  pokemonRewindAt
} from "@/features/projects/helpers/pokemon-timeline"

const times = Array.from(
  { length: Math.round(POKEMON_SCENE.end * 100) + 1 },
  (_, index) => index / 100
)

describe("pokemon timeline", () => {
  it("starts with Squirtle on its own tile and Bulbasaur still in the ball", () => {
    const { bulbasaur, squirtle, won, ball } = pokemonFrameAt(0)

    expect(bulbasaur.scaleY).toBe(0)
    expect(squirtle).toMatchObject({ x: 0, height: 0, scaleX: 1, scaleY: 1 })
    expect(won).toBe(0)
    expect(ball.open).toBe(0)
  })

  it("ends with Bulbasaur standing on the tile it won", () => {
    const { bulbasaur, squirtle, ball, won, burst, shake } = pokemonFrameAt(POKEMON_SCENE.end)

    expect(bulbasaur).toEqual({ x: 0, height: 0, rotate: 0, scaleX: 1, scaleY: 1 })
    expect(squirtle).toMatchObject({ height: 0, rotate: 0, scaleY: 1 })
    expect(squirtle.x).toBeLessThan(0)
    expect(ball.open).toBe(0)
    expect(won).toBe(1)
    expect(burst).toBe(0)
    expect(shake).toBe(0)
  })

  it("never lets a figure jump from one place to another", () => {
    const frames = times.map(pokemonFrameAt)

    for (const name of ["ball", "bulbasaur", "squirtle"] as const) {
      frames.slice(1).forEach((frame, index) => {
        const before = frames[index]?.[name] ?? frame[name]
        const step = Math.hypot(frame[name].x - before.x, frame[name].height - before.height)
        expect(step).toBeLessThan(1.5)
        expect(frame[name].height).toBeGreaterThanOrEqual(0)
      })
    }
  })

  it("holds both still between the hit and Squirtle's fall", () => {
    const { strike, release } = POKEMON_SCENE
    const hit = pokemonFrameAt(strike + 0.08)
    const held = pokemonFrameAt(release)

    expect(held.bulbasaur.x).toBeCloseTo(hit.bulbasaur.x)
    expect(Math.abs(held.squirtle.x - hit.squirtle.x)).toBeLessThan(0.5)
  })

  it("goes back from the last frame to the first one", () => {
    expect(pokemonRewindAt(0)).toEqual(pokemonFrameAt(POKEMON_SCENE.end))
    expect(pokemonRewindAt(1)).toEqual(pokemonFrameAt(0))
  })

  it("only moves the figures back while they cannot be seen", () => {
    const steps = Array.from({ length: 101 }, (_, index) => pokemonRewindAt(index / 100))

    steps.slice(1).forEach((frame, index) => {
      const before = steps[index] ?? frame
      if (frame.squirtle.x === before.squirtle.x) return
      expect(frame.visible).toBe(0)
      expect(before.visible).toBe(0)
    })
  })
})
