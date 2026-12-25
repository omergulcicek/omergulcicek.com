import type { PortreBeard, PortreFace, PortreMouth } from "@/features/projects/types/portre.types"

/** The expressions of Portre (`expressions.constants.ts` there), without the ones the cover does not play. */
export const CALM: PortreFace = {
  browOuter: 164,
  browMiddle: 154,
  browInner: 161,
  eyeCorner: 0,
  eyeUpper: -27,
  eyeLower: 27,
  wink: 0,
  lookX: 0,
  lookY: 0,
  mouthX: 200,
  mouthWidth: 20,
  mouthLeft: 245,
  mouthRight: 245,
  mouthRoundness: 0.6,
  mouthUpper: 257,
  mouthLower: 257,
  tongue: 0,
  teeth: 0
}

/** The mouth at rest. */
export const REST_MOUTHS: Record<PortreMouth, Partial<PortreFace>> = {
  smile: {},
  flat: { mouthWidth: 17, mouthLeft: 253, mouthRight: 253, mouthUpper: 253, mouthLower: 253 },
  smirk: {
    mouthX: 204,
    mouthLeft: 254,
    mouthRoundness: 0.45,
    mouthUpper: 260,
    mouthLower: 260
  },
  grin: {
    mouthWidth: 26,
    mouthLeft: 242,
    mouthRight: 242,
    mouthUpper: 246,
    mouthLower: 271,
    teeth: 1
  }
}

export const SMILE: PortreFace = {
  ...CALM,
  browOuter: 161,
  browMiddle: 149,
  browInner: 158,
  eyeCorner: 2,
  eyeLower: 17,
  mouthWidth: 25,
  mouthLeft: 243,
  mouthRight: 243,
  mouthUpper: 249,
  mouthLower: 270,
  tongue: 0.6
}

/** Laughs with closed eyes. */
export const HAPPY: PortreFace = {
  ...CALM,
  browOuter: 160,
  browMiddle: 147,
  browInner: 157,
  eyeCorner: 6,
  eyeUpper: -16,
  eyeLower: -16,
  mouthWidth: 27,
  mouthLeft: 240,
  mouthRight: 240,
  mouthUpper: 246,
  mouthLower: 277,
  tongue: 1
}

export const WINK: PortreFace = {
  ...CALM,
  wink: 1,
  mouthX: 203,
  mouthWidth: 24,
  mouthLeft: 246,
  mouthRight: 240,
  mouthUpper: 252,
  mouthLower: 268,
  tongue: 0.5
}

/** Makes room for the beard: under a mustache, over a chin beard, or between the two. */
export const MOUTH_FITS: Record<PortreBeard, string | undefined> = {
  none: undefined,
  mustache: "translate(0 4)",
  goatee: "matrix(0.84 0 0 0.84 32 35)",
  circle: "matrix(0.8 0 0 0.66 40 88)",
  short: "matrix(0.84 0 0 0.84 32 41.5)",
  full: "translate(0 4)"
}
