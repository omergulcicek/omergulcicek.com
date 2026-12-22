import { clamp, easeInOutSine, easeOut, keyframes, lerp, linear, segment } from "@/helpers/easing"

/** The moments of the scene, in seconds. */
export const POKEMON_SCENE = {
  /** The ball touches the ground. */
  drop: 0.55,
  /** The ball opens after three shakes. */
  open: 2.15,
  /** Bulbasaur lands beside its ball. */
  out: 2.6,
  /** Both lean back and wait for the other. */
  faceOff: 2.95,
  /** Bulbasaur throws its leaves. */
  attack: 3.62,
  /** The first leaf reaches Squirtle; everything stands still until `release`. */
  strike: 3.86,
  release: 4.04,
  /** Squirtle lands on the tile behind it. */
  pushed: 4.42,
  /** Bulbasaur lands on the tile it won. */
  won: 5.12,
  end: 5.9
} as const

/** The lengths of the scene are in `em`; the cover is 40 of them tall. */
export const TILE_WIDTH = 17

/** Where a figure stands and how it is shaped at one moment. */
export type Pose = {
  x: number
  /** Above the ground. */
  height: number
  rotate: number
  scaleX: number
  scaleY: number
}

export type PokemonFrame = {
  ball: Pose & { open: number }
  bulbasaur: Pose
  squirtle: Pose
  /** The leaves Bulbasaur throws. They stay where they fall. */
  leaves: Pose[]
  /** The size of the burst behind Squirtle while it is hit. */
  burst: number
  /** How far the hit throws the whole picture to the side. */
  shake: number
  /** How visible the figures are on the map, from 0 to 1. */
  visible: number
  /** How much of the middle tile is Bulbasaur's, from 0 to 1; a little over 1 while the border swings. */
  won: number
}

const { drop, open, out, faceOff, attack, strike, release, pushed, won, end } = POKEMON_SCENE

const BALL_X = 21
const BULBASAUR_X = 13.5
const SQUIRTLE_BACK_X = -16.5

const easeIn = (progress: number) => progress ** 2

/** The height of a jump between two moments. */
const jump = (time: number, from: number, to: number, height: number) => {
  const progress = segment(time, from, to)
  return 4 * height * progress * (1 - progress)
}

/** A body keeps its volume: what it loses in height it gains in width. */
const body = (stretch: number, size = 1) => ({
  scaleX: size * (1 + (1 - stretch) * 0.6),
  scaleY: size * stretch
})

function ballAt(time: number): PokemonFrame["ball"] {
  const fall = lerp(21, 0, easeIn(segment(time, 0, drop)))
  const bounces = jump(time, drop, 0.85, 3.4) + jump(time, 0.85, 1.02, 0.9)
  const stretch = keyframes(time, [
    [drop, 1],
    [drop + 0.04, 0.84, easeOut],
    [drop + 0.16, 1.03],
    [0.85, 1],
    [0.89, 0.93, easeOut],
    [1, 1],
    [open - 0.12, 1],
    [open - 0.02, 0.9],
    [open + 0.1, 1.04, easeOut],
    [open + 0.3, 1]
  ])
  return {
    x: keyframes(time, [
      [0, 37],
      [drop, 18, linear],
      [0.85, 20.2, linear],
      [1.1, BALL_X, easeOut]
    ]),
    height: fall + bounces,
    rotate: keyframes(time, [
      [0, -70],
      [drop, 4, linear],
      [1.05, 0],
      // Three shakes; the wait before the last one is the longest.
      [1.14, 0],
      [1.24, -16],
      [1.38, 9],
      [1.48, 0],
      [1.54, 0],
      [1.63, 15],
      [1.75, -8],
      [1.84, 0],
      [1.94, 0],
      [2, -9],
      [2.06, 0]
    ]),
    ...body(stretch),
    open: keyframes(time, [
      [open - 0.02, 0],
      [open + 0.1, 1, easeOut],
      [out, 1],
      [out + 0.18, 0, easeIn]
    ])
  }
}

/** Low and heavy on four feet: short hops, hard landings, and it is down again at once. */
function bulbasaurAt(time: number): Pose {
  const size = keyframes(time, [
    [open + 0.04, 0],
    [open + 0.36, 1, easeOut]
  ])
  const stretch = keyframes(time, [
    [open, 1.06],
    [out, 1.02],
    [out + 0.05, 0.84, easeOut],
    [out + 0.22, 1.01],
    [faceOff, 1],
    // It gathers itself, lower and lower, until it strikes.
    [faceOff + 0.25, 0.94],
    [attack - 0.04, 0.89, linear],
    [attack + 0.08, 1.06, easeOut],
    [release, 1.03],
    [release + 0.18, 0.97],
    [release + 0.36, 1],
    [4.62, 1],
    [4.8, 0.86],
    [4.88, 1.04, easeOut],
    [won, 1.02],
    [won + 0.05, 0.82, easeOut],
    [won + 0.24, 1.02],
    [won + 0.42, 1]
  ])
  return {
    x: keyframes(time, [
      [open, BALL_X - 0.5],
      [out, BULBASAUR_X, linear],
      [faceOff, BULBASAUR_X],
      [faceOff + 0.25, BULBASAUR_X + 0.9],
      [attack - 0.04, BULBASAUR_X + 1.3, linear],
      [attack + 0.08, BULBASAUR_X - 1.6, easeOut],
      [release, BULBASAUR_X - 1.6],
      [release + 0.36, BULBASAUR_X],
      [4.8, BULBASAUR_X],
      [won, 0, linear]
    ]),
    height:
      lerp(4.5, 0, segment(time, open, out)) * (time < out ? 1 : 0) +
      jump(time, open, out, 5.5) +
      jump(time, 4.8, won, 4),
    rotate: keyframes(time, [
      [open, 8],
      [out, 0],
      [faceOff, 0],
      [faceOff + 0.25, 4],
      [attack - 0.04, 6, linear],
      [attack + 0.08, -7, easeOut],
      [release, -7],
      [release + 0.3, 0],
      [4.62, 0],
      [4.8, 4],
      [4.92, -4],
      [won, 1],
      [won + 0.2, 0]
    ]),
    ...body(stretch, size)
  }
}

/** Stands its ground: it leans back to wait, takes the hit whole and rocks before it stands again. */
function squirtleAt(time: number): Pose {
  const stretch = keyframes(time, [
    [drop + 0.02, 1],
    [drop + 0.1, 0.94, easeOut],
    [drop + 0.2, 1.03],
    [drop + 0.38, 0.95],
    [drop + 0.55, 1],
    [faceOff + 0.1, 1],
    [faceOff + 0.4, 0.95],
    [strike, 0.94],
    [strike + 0.04, 0.78, easeOut],
    [release, 0.8],
    [release + 0.1, 1.05],
    [pushed, 1.02],
    [pushed + 0.07, 0.84, easeOut],
    [pushed + 0.28, 1.03],
    [pushed + 0.48, 0.985],
    [pushed + 0.66, 1]
  ])
  const shake = time > strike && time < release ? Math.sin((time - strike) * 130) * 0.4 : 0
  return {
    x:
      keyframes(time, [
        [faceOff + 0.1, 0],
        [faceOff + 0.4, -3],
        [strike, -3.2],
        [strike + 0.04, -4.6, easeOut],
        [release, -4.6],
        [pushed, SQUIRTLE_BACK_X, (progress) => 1 - (1 - progress) ** 1.6]
      ]) + shake,
    height: jump(time, drop + 0.12, drop + 0.34, 1.2) + jump(time, release, pushed, 5),
    rotate: keyframes(time, [
      [faceOff + 0.1, 0],
      [faceOff + 0.4, -4],
      [strike, -4],
      [strike + 0.04, -11, easeOut],
      [release, -11],
      [pushed - 0.1, -17],
      [pushed + 0.08, -8],
      [pushed + 0.38, 3],
      [pushed + 0.62, -1],
      [pushed + 0.8, 0]
    ]),
    ...body(stretch)
  }
}

/** Each leaf's way: out of the bulb, into Squirtle, and down to the ground (`y` is below the figures' feet). */
const LEAVES = [
  { hit: { x: 1.2, height: 5.3 }, rest: { x: -8.8, y: 3.4 }, angle: 6, fallen: 24 },
  { hit: { x: -0.4, height: 7.6 }, rest: { x: -23, y: 2.6 }, angle: -12, fallen: -38 },
  { hit: { x: 0.6, height: 3.1 }, rest: { x: -13, y: 5.4 }, angle: 20, fallen: -14 }
]
const BULB = { x: BULBASAUR_X + 0.8, height: 8.2 }

function leafAt(time: number, index: number): Pose {
  const leaf = LEAVES[index] ?? { hit: BULB, rest: { x: 0, y: 0 }, angle: 0, fallen: 0 }
  const delay = index * 0.035
  const flight = segment(time, attack + delay, strike + delay)
  const fall = segment(time, release, release + 0.5 + index * 0.08)
  const size = segment(time, attack + delay, attack + delay + 0.08)
  return {
    x: lerp(lerp(BULB.x, leaf.hit.x, flight), leaf.rest.x, fall),
    height:
      lerp(lerp(BULB.height, leaf.hit.height, flight), -leaf.rest.y, fall) +
      jump(flight, 0, 1, 3 - index * 0.8) +
      jump(fall, 0, 1, 5),
    rotate: lerp(lerp(leaf.angle + 25, leaf.angle, flight), leaf.fallen, easeInOutSine(fall)),
    scaleX: size,
    scaleY: size
  }
}

/** Everything the cover shows at a given second. */
export function pokemonFrameAt(time: number): PokemonFrame {
  return {
    ball: ballAt(time),
    bulbasaur: bulbasaurAt(time),
    squirtle: squirtleAt(time),
    leaves: LEAVES.map((_, index) => leafAt(time, index)),
    burst: keyframes(time, [
      [strike - 0.01, 0],
      [strike + 0.05, 1, easeOut],
      [release, 0.92],
      [release + 0.12, 0, easeIn]
    ]),
    shake:
      time > strike && time < end
        ? 0.9 * Math.exp((strike - time) * 11) * Math.cos((time - strike) * 48)
        : 0,
    visible: 1,
    won: keyframes(time, [
      [won, 0],
      [won + 0.26, 1.07, easeInOutSine],
      [won + 0.42, 0.98],
      [won + 0.56, 1]
    ])
  }
}

/**
 * The way back to the first frame: the figures fade out where they stand, the border goes back and
 * the first picture fades in. Nobody walks backwards, so it does not look like a film rewinding.
 */
export function pokemonRewindAt(progress: number): PokemonFrame {
  const time = clamp(progress)

  return {
    ...pokemonFrameAt(time < 0.5 ? end : 0),
    visible:
      time < 0.5
        ? 1 - easeInOutSine(segment(time, 0, 0.45))
        : easeInOutSine(segment(time, 0.55, 1)),
    won: 1 - easeInOutSine(segment(time, 0.1, 0.9))
  }
}
