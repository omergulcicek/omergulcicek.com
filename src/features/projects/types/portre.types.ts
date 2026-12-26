export type PortreBeard = "none" | "mustache" | "goatee" | "circle" | "short" | "full"
export type PortreMouth = "flat" | "smile" | "smirk" | "grin"

/** Where a portrait stands on the wall, and what its face needs to be drawn live. */
export type PortrePerson = {
  x: number
  y: number
  size: number
  iris: string
  /** The hint of the lower lip. */
  lip: string
  beard: PortreBeard
  mouth: PortreMouth
  lashes: boolean
  /** How far the brows can rise, from 0 to 1. Low hairlines leave them less room. */
  room: number
}

/** A face described only by numbers, on the 400 grid of Portre, so any expression can glide into any other. */
export type PortreFace = {
  browOuter: number
  browMiddle: number
  browInner: number
  /** Eyes are relative to their center: when upper and lower meet, the eye is closed. */
  eyeCorner: number
  eyeUpper: number
  eyeLower: number
  /** 1 closes the right eye on its own. */
  wink: number
  lookX: number
  lookY: number
  mouthX: number
  mouthWidth: number
  mouthLeft: number
  mouthRight: number
  /** 1 keeps the sides round like an "o", lower values stretch them into a smile. */
  mouthRoundness: number
  mouthUpper: number
  mouthLower: number
  tongue: number
  teeth: number
}
