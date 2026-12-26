import { clamp, lerp } from "@/helpers/easing"

import { CALM } from "@/features/projects/constants/portre-faces.constants"
import type { PortreFace } from "@/features/projects/types/portre.types"

const FIELDS = Object.keys(CALM) as (keyof PortreFace)[]
/** From the upper to the lower lid of an open eye. */
const OPEN_HEIGHT = 54

const px = (value: number) => Math.round(value * 10) / 10

export function mixFaces(from: PortreFace, to: Partial<PortreFace>, progress: number): PortreFace {
  if (progress <= 0) return from
  const face = { ...from }
  for (const field of FIELDS) face[field] = lerp(from[field], to[field] ?? from[field], progress)
  return face
}

function eyePath(face: PortreFace, wink: number) {
  const upper = lerp(face.eyeUpper, -16, wink)
  const lower = lerp(face.eyeLower, -16, wink)
  const corner = lerp(face.eyeCorner, 6, wink)
  return {
    shape: `M-17 ${px(corner)}C-17 ${px(upper)} 17 ${px(upper)} 17 ${px(corner)}C17 ${px(lower)} -17 ${px(lower)} -17 ${px(corner)}Z`,
    line: px(7 - 2 * clamp((lower - upper) / OPEN_HEIGHT)),
    lashes: `translate(0 ${px(corner + (27 + upper) * 0.3)})`
  }
}

/** The face as the outlines Portre draws for it. */
export function facePaths(face: PortreFace, room: number) {
  const { mouthX, mouthWidth, mouthLeft, mouthRight, mouthUpper, mouthLower } = face
  const [left, right] = [px(mouthX - mouthWidth), px(mouthX + mouthWidth)]
  const [innerLeft, innerRight] = [
    px(mouthX - mouthWidth * face.mouthRoundness),
    px(mouthX + mouthWidth * face.mouthRoundness)
  ]
  const mouthTo = (lower: number) =>
    `M${left} ${px(mouthLeft)}C${innerLeft} ${px(mouthUpper)} ${innerRight} ${px(mouthUpper)} ${right} ${px(mouthRight)}` +
    `C${innerRight} ${px(lower)} ${innerLeft} ${px(lower)} ${left} ${px(mouthLeft)}Z`
  const lip = px(Math.max(mouthLeft, mouthRight, (mouthLeft + 3 * mouthLower) / 4) + 9)
  const brow = (field: "browOuter" | "browMiddle" | "browInner") =>
    px(CALM[field] + (face[field] - CALM[field]) * room)
  const [outer, middle, inner] = [brow("browOuter"), brow("browMiddle"), brow("browInner")]

  return {
    mouth: mouthTo(mouthLower),
    teeth: face.teeth > 0 ? mouthTo(lerp(mouthUpper, mouthLower, face.teeth)) : "",
    lip: `M${px(mouthX - 8)} ${lip}Q${px(mouthX)} ${lip + 4} ${px(mouthX + 8)} ${lip}`,
    /** An open mouth takes up that room, and is easy to see without it. */
    lipOpacity: px(Math.max(0, 0.7 - (mouthLower - mouthUpper) / 10)),
    tongue: {
      cx: px(mouthX),
      cy: px((mouthLeft + 3 * mouthLower) / 4 + 1),
      rx: px(mouthWidth * 0.65),
      ry: px(10 * face.tongue)
    },
    eyes: [eyePath(face, 0), eyePath(face, face.wink)] as const,
    iris: `translate(${px(face.lookX)} ${px(face.lookY)})`,
    brows: `M148 ${outer}Q165 ${middle} 182 ${inner}M218 ${inner}Q235 ${middle} 252 ${outer}`
  }
}
