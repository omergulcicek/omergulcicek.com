/** The interactive parts of the posts, as `<Island>` writes them into the HTML. */
export const DEMO_NAMES = [
  "address",
  "button-hierarchy",
  "clip-path",
  "corner-shape",
  "gitscout-cards",
  "logo-story",
  "mask",
  "password",
  "picker-icon",
  "portre",
  "portre-people",
  "sibling-index",
  "stretch",
  "text-box",
  "token"
] as const

export type DemoName = (typeof DEMO_NAMES)[number]
