import { cn } from "cn"

type Side = "left" | "right"

const STRAIGHT = "M50 0V100"
const BEND = "M0 0C0 55 100 45 100 100"

/** The road beside a stop, as tall as the stop. */
export function MilestoneRoad() {
  return <RoadLine path={STRAIGHT} className="inset-y-0 left-1/2 h-full w-0.5 -translate-x-1/2" />
}

type MilestoneRoadBendProps = {
  /** The side of the visual it leaves. The road runs on the other side of it. */
  from: Side
  /** The years until the next stop: the longer the wait, the longer the road. */
  years: number
}

/** The road to the next stop, which stands on the other side. */
export function MilestoneRoadBend({ from, years }: MilestoneRoadBendProps) {
  return (
    <div aria-hidden className="relative" style={{ height: 80 + years * 8 }}>
      <RoadLine
        path={BEND}
        className={cn(
          "inset-y-0 left-1/2 h-full w-[calc(100%-4rem)] -translate-x-1/2 sm:w-32",
          from === "left" && "-scale-x-100"
        )}
      />
    </div>
  )
}

/** The last bit of the road, from the last stop to the middle of the page. */
export function MilestoneRoadEnd({ from }: Pick<MilestoneRoadBendProps, "from">) {
  return (
    <div aria-hidden className="relative h-20">
      <RoadLine
        path={BEND}
        className={cn(
          "inset-y-0 h-full w-[calc(50%-2rem)] sm:w-16",
          from === "left" ? "left-1/2 -scale-x-100" : "right-1/2"
        )}
      />
    </div>
  )
}

/** The road past today: it winds on and fades out before it gets anywhere. */
export function MilestoneRoadAhead() {
  return (
    <div aria-hidden className="relative mx-auto h-44 w-24 mask-b-from-20% mask-b-to-100%">
      <RoadStretch
        path="M50 0C50 22 92 24 92 46S12 66 12 88V100"
        dashed
        className="inset-0 size-full text-neutral-500"
      />
    </div>
  )
}

/**
 * The same stretch twice: the walked road below the veil of the list, the dashes of the road ahead
 * above it. Both colors are opaque, so with `lighten` the dashes vanish on the walked road. No part may start a stacking context, or the veil could not slide in between.
 */
function RoadLine({ path, className }: { path: string; className: string }) {
  return (
    <>
      <RoadStretch path={path} className={cn("z-0 text-primary", className)} />
      <RoadStretch
        path={path}
        dashed
        className={cn("z-20 text-neutral-600 mix-blend-lighten", className)}
      />
    </>
  )
}

type RoadStretchProps = { path: string; className: string; dashed?: boolean }

function RoadStretch({ path, className, dashed = false }: RoadStretchProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden
      className={cn("absolute overflow-visible", className)}
    >
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray={dashed ? "5 5" : undefined}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
