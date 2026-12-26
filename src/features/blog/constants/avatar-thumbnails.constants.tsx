import type { ReactNode } from "react"

import { Portre } from "portre/react"

/** `brand` is the ghost of Portre itself. */
const avatar = <Portre id="brand" size={48} popOut blink={false} reactions={false} />

/**
 * Posts with a live avatar in place of a drawing, by slug. It is no svg drawing and has a
 * background of its own, so it takes no frame. The link around it is what answers a click.
 */
export const AVATAR_THUMBNAILS: Partial<Record<string, ReactNode>> = {
  portre: avatar,
  "portre-live-avatar": avatar
}
