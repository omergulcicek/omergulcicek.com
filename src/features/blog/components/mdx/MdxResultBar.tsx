import { cn } from "cn"

const TONES = {
  win: "bg-brand",
  draw: "bg-muted-foreground/50",
  loss: "bg-destructive"
} as const

type Segment = { label: string; value: number; tone: keyof typeof TONES }

type MdxResultBarProps = {
  title: string
  description?: string
  segments: readonly Segment[]
  locale: string
}

/**
 * `<ResultBar>`: one bar split into parts of a whole, such as wins, draws and losses. The
 * legend repeats every part as text with its count and share, so color is never the only cue.
 */
export function MdxResultBar({ title, description, segments, locale }: MdxResultBarProps) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0)
  const count = new Intl.NumberFormat(locale)
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 })
  const share = (value: number) => (total > 0 ? value / total : 0)

  return (
    <figure className="not-prose my-6 flex flex-col gap-4 rounded-xl border border-border p-4">
      <figcaption className="flex flex-col gap-1">
        <span className="text-sm font-medium">{title}</span>
        {description ? <span className="text-xs text-muted-foreground">{description}</span> : null}
      </figcaption>
      <div aria-hidden className="flex h-3 gap-0.5 overflow-hidden rounded-full">
        {segments.map((segment) =>
          segment.value > 0 ? (
            <span
              key={segment.label}
              className={cn("h-full", TONES[segment.tone])}
              style={{ width: `${share(segment.value) * 100}%` }}
            />
          ) : null
        )}
      </div>
      <ul className="flex flex-wrap justify-between gap-x-6 gap-y-2 text-xs">
        {segments.map((segment) => (
          <li key={segment.label} className="flex items-center gap-2">
            <span aria-hidden className={cn("size-2 rounded-full", TONES[segment.tone])} />
            <span className="text-muted-foreground">{segment.label}</span>
            <span className="font-medium text-foreground tabular-nums">
              {count.format(segment.value)}
            </span>
            <span className="text-muted-foreground tabular-nums">
              {percent.format(share(segment.value))}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  )
}
