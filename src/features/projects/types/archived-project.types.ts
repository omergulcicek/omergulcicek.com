import type { ComponentType } from "react"

export type ArchivedProject = {
  id: string
  /** Texts are functions, so they follow the current locale. */
  title: () => string
  description: () => string
  href: string
  /** The drawn cover. It is decoration: the title and description carry the meaning. */
  cover: ComponentType
  /** The year the repository was created. */
  year: number
  stars: number
}
