import { clamp, easeInOut, easeOut, keyframes, linear, segment } from "@/helpers/easing"

/** When the contributions have built the card; everything after it is counted from here. */
const CARD = 2

/** The moments of the scene, in seconds. */
export const SCENE = {
  /** The button is pressed and the contributions take off. */
  launch: 0.25,
  /** The contributions have built the card. */
  card: CARD,
  /** The card is done and the graph grows back under it. */
  regrow: CARD + 1.7,
  end: CARD + 2.6
} as const

export type CardTier = "bronze" | "silver" | "gold"

/** The owner's real numbers on gitscout.io. */
const RATING = 80
const STATS = [89, 78, 70, 70, 83, 85]

/** The rating at which silver and gold begin. */
const TIER_STARTS = [65, 75]
const WIPE = 0.32

const COUNT_START = CARD + 0.15
const COUNT_END = CARD + 2

const ratingAt = (time: number) =>
  Math.round(
    keyframes(time, [
      [COUNT_START, 0],
      [CARD + 0.65, 64, linear],
      [CARD + 1.4, 74, linear],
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

/** The card lands, and later climbs two tiers: each one throws sparks. */
export const SPARK_TIMES = [SCENE.card, SILVER_AT, GOLD_AT] as const

const bump = (time: number, from: number, to: number) => Math.sin(Math.PI * segment(time, from, to))

/** Everything the card shows at a given second. Each new tier wipes over the one before it. */
export function cardAt(time: number) {
  const tier: CardTier = time >= GOLD_AT ? "gold" : time >= SILVER_AT ? "silver" : "bronze"
  const counted = keyframes(time, [
    [COUNT_START, 0],
    [COUNT_END, 1, easeOut]
  ])
  // The sway dies out, so the card comes to rest facing the reader.
  const sway = 1 - segment(time, COUNT_END, SCENE.end)
  const pop = TIER_TIMES.reduce((sum, at) => sum + bump(time, at - 0.06, at + 0.3) * 0.06, 0)

  return {
    tier,
    tierProgress: segment(time, tierStart(tier), tierStart(tier) + 0.4),
    rating: ratingAt(time),
    stats: STATS.map((stat) => Math.round(stat * counted)),
    opacity: segment(time, SCENE.card - 0.12, SCENE.card + 0.12),
    silverWipe: segment(time, SILVER_AT, SILVER_AT + WIPE),
    goldWipe: segment(time, GOLD_AT, GOLD_AT + WIPE),
    glare: easeInOut(segment(time, COUNT_END - 0.1, SCENE.end)),
    rotateX: Math.sin(time * 1.7) * 2 * sway,
    rotateY: Math.sin(time * 1.9) * 6 * sway,
    scale: 0.94 + 0.06 * easeOut(segment(time, SCENE.card - 0.12, SCENE.card + 0.5)) + pop
  }
}

function tierStart(tier: CardTier) {
  return tier === "gold" ? GOLD_AT : tier === "silver" ? SILVER_AT : SCENE.card + 0.05
}

/** The search bar presses in, then leaves with the contributions. */
export function searchAt(time: number) {
  return {
    press: clamp(bump(time, 0, 0.24)),
    leave: easeInOut(segment(time, SCENE.launch + 0.05, SCENE.launch + 0.75))
  }
}
