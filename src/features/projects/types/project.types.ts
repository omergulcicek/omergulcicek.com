import type { ComponentType } from "react"

export type ProjectCoverProps = {
  /** Whether the cover is playing or on its last frame; covers drawn with CSS follow `data-playing` instead. */
  playing: boolean
}

export type Project = {
  id: string
  /** Texts are functions, so they follow the current locale. */
  title: () => string
  description: () => string
  href: string
  /** The drawn cover. It is decoration: the title and description carry the meaning. */
  cover: ComponentType<ProjectCoverProps>
  /** How long the cover's animation takes, in ms. */
  duration: number
}
