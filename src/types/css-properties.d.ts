import "react"

declare module "react" {
  interface CSSProperties {
    /** Position in a sequence, for staggered CSS transitions. */
    "--level"?: number
    /** Where an element of a drawn cover or thumbnail moves to, as CSS lengths. */
    "--x"?: string
    "--y"?: string
    /** The bulb behind a window of the Arasta cover. */
    "--lamp"?: string
    /** How far a side card of the Gitscout thumbnail turns to hide behind the front one. */
    "--fold"?: string
    /** How far a part of a thumbnail leans while it is away from its place. */
    "--tilt"?: string
    /** How large that part gets while it is away. */
    "--scale"?: string
    /** Where a part of an archived project's drawing goes before it returns, as a CSS transform. */
    "--move"?: string
    /** The project color an archived project's background is mixed from. */
    "--tint"?: string
    /** The cover color of a book on the drawn shelf, and how tall the book stands. */
    "--spine"?: string
    "--tall"?: string
  }
}
