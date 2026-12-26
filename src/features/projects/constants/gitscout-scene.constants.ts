/** The cover is 40 `em` high. The scene is measured in them, from the middle to the sides and from the floor up. */
export const COVER_HEIGHT = 40
/** The flat ground in the middle of `gitscout-sky.png`. */
export const GROUND = 4
/** The mascot is six blocks of one `em`. */
export const MASCOT_SIZE = 6

/** The card on its own grid, before the scene scales it. */
export const CARD_SIZE = { width: 18, height: 27 } as const

/** Where the username is typed. The mascot jumps against its lower edge. */
export const SEARCH_BOX = { width: 35.2, height: 5.76, bottom: 20.2 } as const

/**
 * The stairs that the mascot climbs: `x` is the middle of a step, `height` its top. Icon is the tier over
 * gold; the card has not reached it yet.
 */
export const STEP_WIDTH = 6.1
export const STEPS = [
  { tier: "bronze", x: 3.05, height: 7 },
  { tier: "silver", x: 9.15, height: 13 },
  { tier: "gold", x: 15.25, height: 19 },
  { tier: "icon", x: 21.35, height: 25 }
] as const
