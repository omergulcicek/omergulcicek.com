import type { ComponentType } from "react"

import { cn } from "cn"
import { useIntersectionObserver } from "usehooks-ts"

import type { Milestone } from "@/features/milestones/types/milestone.types"

/** The frame of the project covers, so a drawing weighs as much as a photo. */
const FRAME_CLASS =
  "relative overflow-hidden rounded-xl after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:ring-1 after:ring-foreground/10 after:ring-inset"

type MilestoneVisualProps = {
  visual: Milestone["visual"]
  /** The first photo is on screen when the page opens. */
  priority: boolean
}

export function MilestoneVisual({ visual, priority }: MilestoneVisualProps) {
  if ("drawing" in visual) return <Drawing drawing={visual.drawing} />

  const { src, alt, width, height, shape, position } = visual.photo

  return (
    <div className={FRAME_CLASS}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        style={{ objectPosition: position }}
        className={cn(
          "w-full bg-card object-cover",
          shape === "landscape" ? "aspect-4/3" : "aspect-4/5"
        )}
      />
    </div>
  )
}

/** Decorative: the title beside it tells the story. Its loop only runs while it is on screen. */
function Drawing({ drawing: Picture }: { drawing: ComponentType }) {
  const { ref, isIntersecting } = useIntersectionObserver()

  return (
    <div
      ref={ref}
      aria-hidden
      data-playing={isIntersecting}
      className={cn("milestone-drawing grid aspect-4/3 place-items-center bg-card", FRAME_CLASS)}
    >
      <div className="aspect-10/7 w-3/5">
        <Picture />
      </div>
    </div>
  )
}
