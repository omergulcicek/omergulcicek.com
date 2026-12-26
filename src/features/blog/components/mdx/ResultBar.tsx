import { cn } from "cn"

import { FigureTitle } from "@/features/blog/components/mdx/FigureTitle"
import type { Locale } from "@/paraglide/runtime.js"

const TONES = {
  win: "bg-brand",
  draw: "bg-foreground/25",
  loss: "bg-destructive/80"
}

type ResultBarProps = {
  title: string
  description?: string
  segments: readonly { label: string; value: number; tone: keyof typeof TONES }[]
  locale: Locale
}

/** `<ResultBar>`: the parts of a whole in one bar, with the count and share of each below it. */
export function ResultBar({ title, description, segments, locale }: ResultBarProps) {
  const total = segments.reduce((sum, { value }) => sum + value, 0) || 1
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 })

  return (
    <figure className="not-prose flex flex-col gap-4">
      <FigureTitle title={title} description={description} />
      <div aria-hidden className="flex h-2 gap-1">
        {segments.map(({ label, value, tone }) => (
          <span
            key={label}
            className={cn("rounded-full", TONES[tone])}
            style={{ flexGrow: value / total }}
          />
        ))}
      </div>
      <ul className="flex justify-between gap-4 text-sm">
        {segments.map(({ label, value, tone }) => (
          <li
            key={label}
            className="flex flex-col gap-0.5 last:items-end last:text-right nth-[2]:items-center"
          >
            <span className="font-mono text-xl tracking-tight tabular-nums">
              {value.toLocaleString(locale)}
            </span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden className={cn("size-1.5 rounded-full", TONES[tone])} />
              {label}
            </span>
            <span className="font-mono text-mono-sm text-muted-foreground tabular-nums">
              {percent.format(value / total)}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  )
}
