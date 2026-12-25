import { easeOut, segment } from "@/helpers/easing"

import { SKYLINE } from "@/features/projects/constants/gitscout-card.constants"

const LEVELS = [...SKYLINE].map((digit) => Number.parseInt(digit, 16))
const WIDTH = 320
/** One week is one column, and a level of it is as high as the column is wide. */
const STEP = WIDTH / LEVELS.length
/** Where an empty week lies. The card's flat ground starts there. */
const BASELINE = 308
/** The ends stand out at the sides and stop here. */
const ENDS_BOTTOM = BASELINE + 4 * STEP
const EDGE = 2.5
/** So no hairline shows between two columns, or between them and the ground. */
const OVERLAP = 0.05
/** The columns reach this far into the flat ground, so their seam never shows when the card is scaled. */
const SEAM = 12
const PEAK = Math.max(...LEVELS)
/** The columns under the mascot, which stands on the highest of them. */
const MASCOT_COLUMNS = [46, 51] as const
/** This share of the time passes before the last column starts to rise. */
const STAGGER = 0.5

const px = (value: number) => `${Math.round(value * 100) / 100}`
const box = (x: number, y: number, width: number) =>
  `M${px(x)} ${px(y)}h${px(width)}v${EDGE}h${px(-width)}z`

/**
 * The year on the card while it rises, from the oldest week to the newest. The columns grow in whole levels,
 * so they stay on the card's pixel grid.
 *
 * @param grown From 0, a flat card, to 1, the real skyline.
 */
export function skylineAt(grown: number) {
  const levels = LEVELS.map((level, index) => {
    const start = (index / (LEVELS.length - 1)) * STAGGER
    return Math.round(level * easeOut(segment(grown, start, start + 1 - STAGGER)))
  })
  const tops = levels.map((level) => BASELINE - level * STEP)
  const [first = BASELINE] = tops
  const last = tops.at(-1) ?? BASELINE
  // The ends step down once more on their way out.
  const [left, right] = [first + STEP, last + STEP]
  const columns = tops.map((top, index) => `V${px(top)}H${px((index + 1) * STEP)}`).join("")

  return {
    ground:
      `M0 ${px(ENDS_BOTTOM)}H${px(-STEP)}V${px(left)}H0${columns}V${px(right)}H${px(WIDTH + STEP)}` +
      `V${px(ENDS_BOTTOM)}H${WIDTH}V${BASELINE + SEAM}H0z`,
    edges:
      box(-STEP, left, STEP + OVERLAP) +
      tops.map((top, index) => box(index * STEP, top, STEP + OVERLAP)).join("") +
      box(WIDTH, right, STEP),
    /** The line along the photo, for the shadow on it. */
    relief: `M0 ${px(first)}${columns}`,
    /** How far the mascot still is below its place. */
    mascotDrop: (PEAK - Math.max(...levels.slice(...MASCOT_COLUMNS))) * STEP
  }
}
