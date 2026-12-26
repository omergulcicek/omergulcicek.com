import type { Experience } from "@/features/experiences/types/experience.types"

/** Where the first and the last badge hang on the cover, which is 640 wide. */
const FIRST_X = 64
const LAST_X = 576

/** The upper row hangs on short lanyards, the lower one on lanyards that reach below its cards. */
const SHORT_LANYARDS = [38, 32, 41, 35, 39]
const LONG_LANYARDS = [167, 173, 164, 170]

/** How far a card is turned on its clip while it hangs still, in degrees. */
const TILTS = [-1.6, 1.2, 0.8, -1.4, 1.8, -0.7, -1.2]

export type Badge = {
  id: string
  logos: Experience["logos"]
  color: string
  year: string
  since?: string
  /** The peg it hangs on, counted from the left. */
  level: number
  x: number
  lanyard: number
  tilt: number
}

/**
 * One badge for every role, in the order they started: the first half fills the upper row from
 * left to right, the rest the lower one. The rows share the rail peg by peg, so the long lanyards
 * run between the upper cards. The lower row comes first, to be drawn behind the upper one.
 */
export function getBadges(experiences: Experience[]): Badge[] {
  const oldestFirst = [...experiences].sort((a, b) => a.startDate.localeCompare(b.startDate))
  const upperCount = Math.ceil(oldestFirst.length / 2)
  const step = (LAST_X - FIRST_X) / Math.max(oldestFirst.length - 1, 1)

  const badges = oldestFirst.map(({ id, logos, color, startDate, since }, index) => {
    const upper = index < upperCount
    const place = upper ? index : index - upperCount
    const level = upper ? place * 2 : place * 2 + 1
    const lanyards = upper ? SHORT_LANYARDS : LONG_LANYARDS

    return {
      id,
      logos,
      color,
      year: startDate.slice(0, 4),
      since,
      level,
      x: FIRST_X + level * step,
      lanyard: lanyards[place % lanyards.length] ?? 0,
      tilt: TILTS[level % TILTS.length] ?? 0
    }
  })

  return [...badges.slice(upperCount), ...badges.slice(0, upperCount)]
}
