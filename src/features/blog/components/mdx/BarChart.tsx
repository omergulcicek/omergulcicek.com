import { cn } from "cn"

import { FigureTitle } from "@/features/blog/components/mdx/FigureTitle"

type Bar = {
  label: string
  value: number
  /** Shown instead of the number, such as "%87" or a sentence. */
  display?: string
}

type BarChartProps = {
  title: string
  description?: string
  data: readonly Bar[]
  /** The value of a full bar: the end of the scale, or the largest value without one. */
  max?: number
}

/** A display text up to this long fits beside its bar. */
const SHORT_DISPLAY = 6
/** A scale up to this many whole numbers is counted in steps instead of measured in length. */
const MAX_STEPS = 8

/** One bar. A short whole-number scale shows its steps, since a reader can count them. */
function Track({
  value,
  max,
  steps,
  isLead
}: {
  value: number
  max: number
  steps: boolean
  isLead: boolean
}) {
  const fill = isLead ? "bg-brand" : "bg-foreground/45"

  if (steps) {
    return (
      <span aria-hidden className="flex gap-1">
        {Array.from({ length: max }, (_, step) => (
          <span
            key={step}
            className={cn("h-1.5 flex-1 rounded-full", step < value ? fill : "bg-foreground/10")}
          />
        ))}
      </span>
    )
  }

  return (
    <span aria-hidden className="block h-1.5 rounded-full bg-foreground/10">
      <span
        className={cn("chart-bar block h-full rounded-full", fill)}
        style={{ width: `${(value / max) * 100}%` }}
      />
    </span>
  )
}

/**
 * `<BarChart>`: values side by side, the largest one in the site's color. Every value is written
 * out, so the bars themselves are hidden from screen readers. Longer texts go above their bar.
 */
export function BarChart({ title, description, data, max: scaleEnd }: BarChartProps) {
  const largest = Math.max(...data.map(({ value }) => value))
  const max = scaleEnd ?? largest
  const steps =
    scaleEnd !== undefined &&
    scaleEnd <= MAX_STEPS &&
    data.every(({ value }) => Number.isInteger(value))
  const isInline = data.every(({ display = "" }) => display.length <= SHORT_DISPLAY)

  return (
    <figure className="not-prose flex flex-col gap-5">
      <FigureTitle title={title} description={description} />
      <ul className={cn("text-sm", isInline ? "chart-rows grid gap-y-3" : "flex flex-col gap-4")}>
        {data.map(({ label, value, display }) => {
          const isLead = value === largest
          const text = (
            <span
              className={cn(
                "tabular-nums",
                isLead ? "text-foreground" : "text-muted-foreground",
                isInline && "text-right font-mono text-mono-sm"
              )}
            >
              {display ?? value}
            </span>
          )
          const track = <Track value={value} max={max} steps={steps} isLead={isLead} />

          return isInline ? (
            <li key={label} className="col-span-3 grid grid-cols-subgrid items-center gap-x-4">
              <span className={cn(!isLead && "text-foreground/80")}>{label}</span>
              {track}
              {text}
            </li>
          ) : (
            <li key={label} className="flex flex-col gap-2">
              <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                <span className={cn(!isLead && "text-foreground/80")}>{label}</span>
                {text}
              </span>
              {track}
            </li>
          )
        })}
      </ul>
    </figure>
  )
}
