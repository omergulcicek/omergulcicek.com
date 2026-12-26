import type { ComponentType } from "react"

export type UsesItem = {
  /** The product's name, the same in every language. */
  name: string
  icon: ComponentType<{ className?: string }>
  /** One line on why or what for; left out when the name says it all. */
  note?: () => string
  href?: string
}

export type UsesSection = { id: string; title: () => string; items: readonly UsesItem[] }
