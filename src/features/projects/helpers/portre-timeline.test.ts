import { describe, expect, it } from "vitest"

import { PORTRE_PEOPLE } from "@/features/projects/constants/portre-people.constants"
import { faceAt, PORTRE_SCENE } from "@/features/projects/helpers/portre-timeline"

const star = PORTRE_PEOPLE.length - 1
const faces = (time: number, waited: number) =>
  PORTRE_PEOPLE.map((person, index) => faceAt(index, person, time, waited))

describe("portre timeline", () => {
  it("lets everyone blink and look around on their own", () => {
    const looks = Array.from({ length: 80 }, (_, index) => faces(0, index / 10))
    const distinct = new Set(
      PORTRE_PEOPLE.map((_, person) => looks.map((wall) => wall[person]?.lookX.toFixed(1)).join())
    )

    expect(distinct.size).toBeGreaterThan(PORTRE_PEOPLE.length - 3)
  })

  it("winks first, and everyone smiles before it is over", () => {
    expect(faces((PORTRE_SCENE.wink + PORTRE_SCENE.smile) / 2, 5)[star]?.wink).toBe(1)
    for (const face of faces(3.7, 5)) expect(face.mouthLower - face.mouthUpper).toBeGreaterThan(18)
  })

  it("goes back to its own life without a jump", () => {
    const [last, after] = [faces(PORTRE_SCENE.end - 0.001, 9), faces(PORTRE_SCENE.end, 9)]

    last.forEach((face, index) => {
      expect(face.lookX).toBeCloseTo(after[index]?.lookX ?? NaN, 1)
      expect(face.mouthLower).toBeCloseTo(after[index]?.mouthLower ?? NaN, 1)
    })
  })
})
