/** The card's own grid, and how far its plate and skyline reach past it. The faces are drawn with this room. */
export const CARD_VIEW_BOX = "-10 -10 340 500"

/** The owner's last 52 weeks as the card draws them: one hex digit each, as `encodeSkyline()` of Gitscout made it. */
export const SKYLINE = "4643144320244521000200256544266543200100268ca959dfd9"

/** The colors of Gitscout's 2027 cards. */
export const TIER_COLORS = {
  bronze: { ground: "#e6b48a", edge: "#ffe6d0", ink: "#2b1406" },
  silver: { ground: "#cfd5dc", edge: "#ffffff", ink: "#161b22" },
  gold: { ground: "#edc04a", edge: "#ffeaa0", ink: "#241900" }
} as const

/** The mascot on top of the busiest week, and the outline that keeps it readable on the photo. */
export const MASCOT = {
  body: "M300 192h4v4h-4zM288 196h4v4h-4zM292 196h4v4h-4zM296 196h4v4h-4zM300 196h4v4h-4zM284 200h4v4h-4zM288 200h4v4h-4zM292 200h4v4h-4zM296 200h4v4h-4zM300 200h4v4h-4zM304 200h4v4h-4zM284 204h4v4h-4zM292 204h4v4h-4zM296 204h4v4h-4zM304 204h4v4h-4zM284 208h4v4h-4zM288 208h4v4h-4zM292 208h4v4h-4zM296 208h4v4h-4zM300 208h4v4h-4zM304 208h4v4h-4zM288 212h4v4h-4zM300 212h4v4h-4z",
  halo: "M300 188h4v4h-4zM288 192h4v4h-4zM292 192h4v4h-4zM296 192h4v4h-4zM304 192h4v4h-4zM284 196h4v4h-4zM304 196h4v4h-4zM280 200h4v4h-4zM308 200h4v4h-4zM280 204h4v4h-4zM288 204h4v4h-4zM300 204h4v4h-4zM308 204h4v4h-4zM280 208h4v4h-4zM308 208h4v4h-4zM284 212h4v4h-4zM292 212h4v4h-4zM296 212h4v4h-4zM304 212h4v4h-4z"
} as const
