import { clamp, easeInOut, easeOut, keyframes, lerp, linear, segment } from "@/helpers/easing"

import {
  GROUND,
  MASCOT_SIZE,
  SEARCH_BOX,
  STEPS
} from "@/features/projects/constants/gitscout-scene.constants"

/** The moments of the scene, in seconds. */
export const SCENE = {
  /** The mascot jumps against the search bar, which breaks into pixels. */
  hit: 0.45,
  /** The pixels have built the card. */
  card: 1.3,
  /** The stairs go down and the rival comes in. */
  duel: 4.1,
  /** The two cards meet. */
  clash: 4.95,
  end: 6.2
} as const

export type CardTier = "bronze" | "silver" | "gold"

/** The owner's real numbers on gitscout.io. */
const RATING = 80
const STATS = [89, 78, 70, 70, 83, 85]

/** Where bronze begins: no card is rated lower. */
const LOWEST_RATING = 30
/** The rating at which silver and gold begin. */
const TIER_STARTS = [65, 75]
const WIPE = 0.32

const COUNT_START = SCENE.card + 0.1
const COUNT_END = 3.4

const ratingAt = (time: number) =>
  Math.round(
    keyframes(time, [
      [COUNT_START, LOWEST_RATING],
      [2, 64, linear],
      [2.8, 74, linear],
      [COUNT_END, RATING, easeOut]
    ])
  )

/** When each tier begins, read from the same count that the card shows. */
const TIER_TIMES = TIER_STARTS.map((start) => {
  let time = COUNT_START
  while (ratingAt(time) < start) time += 1 / 1000
  return time
})
const [SILVER_AT = 0, GOLD_AT = 0] = TIER_TIMES

/** The card is built, climbs two tiers and meets its rival: each one throws pixels. */
export const SPARK_TIMES = [SCENE.card, SILVER_AT, GOLD_AT, SCENE.clash] as const

const bump = (time: number, from: number, to: number) => Math.sin(Math.PI * segment(time, from, to))
/** Both cards push towards each other and fall back. */
const pushAt = (time: number) => bump(time, SCENE.clash - 0.14, SCENE.clash + 0.26)

/** The card next to the stairs, and later opposite its rival: how far from the middle, how low, how large. */
const BESIDE_STAIRS = { x: -13, y: 0, scale: 1.15 }
const IN_DUEL = { x: -13.6, y: 2.6, scale: 0.95 }

/** Everything the card shows at a given second. Each new tier wipes over the one before it. */
export function cardAt(time: number) {
  const rating = ratingAt(time)
  const [silver = 0, gold = 0] = TIER_STARTS
  const tier: CardTier = rating >= gold ? "gold" : rating >= silver ? "silver" : "bronze"
  const counted = keyframes(time, [
    [COUNT_START, 0],
    [COUNT_END, 1, easeOut]
  ])
  const duel = easeInOut(segment(time, SCENE.duel, SCENE.clash - 0.15))
  // The sway dies out, so the card comes to rest facing the reader.
  const sway = 1 - segment(time, SCENE.duel, SCENE.clash)
  const pop = TIER_TIMES.reduce((sum, at) => sum + bump(time, at - 0.06, at + 0.3) * 0.05, 0)
  const landed = 0.96 + 0.04 * easeOut(segment(time, SCENE.card - 0.12, SCENE.card + 0.5))

  return {
    tier,
    rating,
    /** The year on the card rises while the rating is counted. */
    grown: segment(time, COUNT_START, COUNT_END),
    stats: STATS.map((stat) => Math.round(stat * counted)),
    opacity: segment(time, SCENE.card - 0.14, SCENE.card + 0.1),
    silverWipe: segment(time, SILVER_AT, SILVER_AT + WIPE),
    goldWipe: segment(time, GOLD_AT, GOLD_AT + WIPE),
    glare: easeInOut(segment(time, COUNT_END - 0.1, SCENE.duel)),
    rotateX: Math.sin(time * 1.7) * 2 * sway,
    rotateY: Math.sin(time * 1.9) * 5 * sway,
    x: lerp(BESIDE_STAIRS.x, IN_DUEL.x, duel) + pushAt(time) * 1.4,
    y: lerp(BESIDE_STAIRS.y, IN_DUEL.y, duel),
    scale: lerp(BESIDE_STAIRS.scale, IN_DUEL.scale, duel) * landed + pop
  }
}

/** The unknown card that challenges the finished one. */
export function rivalAt(time: number) {
  const entered = easeOut(segment(time, SCENE.duel + 0.25, SCENE.clash))
  return {
    x: lerp(50, -IN_DUEL.x, entered) - pushAt(time) * 1.4,
    y: IN_DUEL.y,
    scale: IN_DUEL.scale,
    rotate: (1 - entered) * 10
  }
}

/** How far each step has risen out of the ground, from 0 to 1. */
export function stairsAt(time: number) {
  return STEPS.map((_, index) => {
    const up = easeOut(segment(time, 0.55 + index * 0.08, 1.05 + index * 0.08))
    const down = easeInOut(
      segment(time, SCENE.duel + (STEPS.length - 1 - index) * 0.04, SCENE.duel + 0.5)
    )
    return up * (1 - down)
  })
}

/** The words over the search bar, the ones over the duel, and the "VS" between the cards. */
export function wordsAt(time: number) {
  const { clash, hit } = SCENE
  return {
    build: 1 - segment(time, hit, hit + 0.2),
    duel: easeOut(segment(time, clash - 0.25, clash + 0.15)),
    versus: segment(time, clash - 0.02, clash + 0.1),
    versusScale: 1 + (1 - easeOut(segment(time, clash - 0.02, clash + 0.3))) * 0.8
  }
}

/** The search bar is knocked up by the mascot and breaks. */
export function searchAt(time: number) {
  return {
    opacity: 1 - segment(time, SCENE.hit + 0.06, SCENE.hit + 0.18),
    lift: easeOut(segment(time, SCENE.hit, SCENE.hit + 0.18)) * 1.6
  }
}

type Spot = { x: number; y: number }
type Hop = { from: number; to: number; target: Spot; lift: number }

const [BRONZE_STEP, SILVER_STEP, GOLD_STEP] = STEPS.map(({ x, height }) => ({ x, y: height }))
const START: Spot = { x: 0, y: GROUND }
/** The height at which its head touches the search bar. */
const AT_BAR: Spot = { x: 0, y: SEARCH_BOX.bottom - MASCOT_SIZE }

/** What the mascot does, hop by hop. Between two hops it stands. */
const HOPS: readonly Hop[] = [
  { from: 0.13, to: SCENE.hit, target: AT_BAR, lift: 2.5 },
  { from: SCENE.hit, to: 1.1, target: BRONZE_STEP ?? START, lift: 1 },
  { from: SILVER_AT - 0.4, to: SILVER_AT, target: SILVER_STEP ?? START, lift: 5 },
  { from: GOLD_AT - 0.4, to: GOLD_AT, target: GOLD_STEP ?? START, lift: 5 },
  { from: COUNT_END - 0.05, to: COUNT_END + 0.33, target: GOLD_STEP ?? START, lift: 2.6 },
  { from: SCENE.duel, to: SCENE.duel + 0.62, target: START, lift: 5 },
  { from: SCENE.clash, to: SCENE.clash + 0.42, target: START, lift: 3.4 }
]
const SQUASH = 0.12
const FLAT = 0.2

/** Where the mascot is, and how much it is squashed before and after a hop. */
export function mascotAt(time: number) {
  let spot = START
  let squash = 0
  for (const { from, to, target, lift } of HOPS) {
    if (time > from && time < to) {
      const progress = segment(time, from, to)
      return {
        x: lerp(spot.x, target.x, progress),
        y: lerp(spot.y, target.y, progress) + lift * 4 * progress * (1 - progress),
        squash: 0
      }
    }
    // It does not land on the search bar.
    if (target !== AT_BAR)
      squash = Math.max(squash, bump(time, to - SQUASH / 2, to + SQUASH) * FLAT)
    if (spot !== AT_BAR)
      squash = Math.max(squash, bump(time, from - SQUASH, from + SQUASH / 2) * FLAT)
    if (time < to) break
    spot = target
  }
  return { ...spot, squash }
}

const HOP_EVERY = 4.6
const BLINK_EVERY = 2.9

/** The mascot while nothing happens: it blinks, and now and then it hops on the spot. */
export function mascotIdleAt(waited: number) {
  const hop = segment(waited % HOP_EVERY, HOP_EVERY - 0.4, HOP_EVERY)
  const blink = waited % BLINK_EVERY
  return {
    lift: 1.3 * 4 * hop * (1 - hop),
    isBlinking: clamp(blink, BLINK_EVERY - 0.14, BLINK_EVERY) === blink
  }
}
