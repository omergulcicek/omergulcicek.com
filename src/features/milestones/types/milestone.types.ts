import type { ComponentType } from "react"

type MilestonePhoto = {
  src: string
  alt: string
  width: number
  height: number
  shape: "landscape" | "portrait"
  /** CSS object-position, for a subject that is not in the middle. */
  position?: string
}

/** A stop shows a real photo or, when there is none, a small drawing. */
type MilestoneVisual = { photo: MilestonePhoto } | { drawing: ComponentType }

export type Milestone = {
  id: string
  year: number
  title: string
  /** May hold `*emphasized*` parts. */
  description?: string
  href?: string
  visual: MilestoneVisual
}
