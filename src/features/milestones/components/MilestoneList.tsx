import { ArrowUpRightIcon } from "lucide-react"
import { cn } from "cn"

import { EmphasizedText } from "@/components/shared/EmphasizedText"
import {
  MilestoneRoad,
  MilestoneRoadAhead,
  MilestoneRoadBend,
  MilestoneRoadEnd
} from "@/features/milestones/components/MilestoneRoad"
import { MilestoneVisual } from "@/features/milestones/components/MilestoneVisual"
import { getMilestones } from "@/features/milestones/constants/milestones.constants"
import type { Milestone } from "@/features/milestones/types/milestone.types"
import * as m from "@/paraglide/messages.js"

/**
 * The stops from the oldest to today, along one road. It runs beside the visuals and changes sides
 * with them, so it never crosses a photo or a text. The veil between its two layers uncovers the
 * walked part as the page scrolls.
 */
export function MilestoneList() {
  const milestones = getMilestones()
  const last = milestones.length - 1

  return (
    <div>
      <div className="relative isolate mt-5">
        <div aria-hidden className="milestone-veil absolute inset-0 z-10 bg-background" />
        <ol>
          {milestones.map((milestone, index) => {
            const side = index % 2 === 0 ? "left" : "right"
            const next = milestones[index + 1]

            return (
              <li key={milestone.id}>
                <MilestoneStop milestone={milestone} side={side} first={index === 0} />
                {next && <MilestoneRoadBend from={side} years={next.year - milestone.year} />}
              </li>
            )
          })}
        </ol>
        <MilestoneRoadEnd from={last % 2 === 0 ? "left" : "right"} />
        <p className={cn(MARKER_CLASS, "mx-auto bg-foreground text-background")}>
          {m.journey_today()}
        </p>
      </div>
      <MilestoneRoadAhead />
    </div>
  )
}

/** A sign on the road. */
const MARKER_CLASS =
  "relative z-30 w-fit rounded-full px-2 py-1 sm:px-2.5 font-mono text-mono-sm font-medium"

type MilestoneStopProps = {
  milestone: Milestone
  /** Where the visual stands. */
  side: "left" | "right"
  first: boolean
}

function MilestoneStop({ milestone, side, first }: MilestoneStopProps) {
  const { year, visual } = milestone
  const onLeft = side === "left"

  return (
    <article
      className={cn(
        "grid gap-y-4 sm:items-center",
        onLeft
          ? "grid-cols-[minmax(0,1fr)_4rem] sm:grid-cols-[calc(50%+1.5rem)_5rem_minmax(0,1fr)]"
          : "grid-cols-[4rem_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_5rem_calc(50%+1.5rem)]"
      )}
    >
      <div
        className={cn(
          "relative z-30 row-start-1",
          onLeft ? "col-start-1" : "col-start-2 sm:col-start-3"
        )}
      >
        <MilestoneVisual visual={visual} priority={first} />
      </div>
      <div
        className={cn(
          "relative row-span-2 row-start-1 flex items-center justify-center self-stretch overflow-hidden sm:row-span-1",
          onLeft ? "col-start-2" : "col-start-1 sm:col-start-2"
        )}
      >
        <MilestoneRoad />
        <p
          className={cn(
            MARKER_CLASS,
            "bg-background text-foreground ring-1 ring-foreground/20 ring-inset",
            // The road starts here: nothing shows above the first sign.
            first &&
              "before:absolute before:inset-x-0 before:bottom-full before:h-96 before:bg-background"
          )}
        >
          <time dateTime={String(year)}>{year}</time>
        </p>
      </div>
      <div
        className={cn(
          "relative z-30 row-start-2 sm:row-start-1",
          onLeft ? "col-start-1 sm:col-start-3" : "col-start-2 sm:col-start-1"
        )}
      >
        <MilestoneText milestone={milestone} />
      </div>
    </article>
  )
}

function MilestoneText({ milestone }: { milestone: Milestone }) {
  const { title, description, href } = milestone

  return (
    <>
      <h2 className="text-lg leading-snug font-medium tracking-tight text-balance">
        {href ? <MilestoneLink href={href} title={title} /> : title}
      </h2>
      {description && (
        <p className="mt-1.5 leading-relaxed text-balance text-muted-foreground">
          <EmphasizedText message={description} />
        </p>
      )}
    </>
  )
}

function MilestoneLink({ href, title }: { href: string; title: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      {title}
      <ArrowUpRightIcon
        aria-hidden
        className="ml-1 inline size-4 text-muted-foreground transition-[translate,color] duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none"
      />
      <span className="sr-only"> ({m.projects_opens_new_tab()})</span>
    </a>
  )
}
