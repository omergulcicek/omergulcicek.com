type Bar = {
  label: string
  value: number
  /** Shown beside the bar instead of the number, such as a round name. */
  display?: string
}

type MdxBarChartProps = {
  title: string
  description?: string
  data: readonly Bar[]
  /** The value of a full bar; defaults to the largest value. */
  max?: number
}

/**
 * `<BarChart>`: horizontal bars as plain HTML, so the labels are real text for screen readers
 * and the chart fits a phone screen without a chart library. A zero value shows no bar, only
 * its text, which suits rows like "did not qualify".
 */
export function MdxBarChart({ title, description, data, max }: MdxBarChartProps) {
  const full = max ?? Math.max(1, ...data.map((bar) => bar.value))

  return (
    <figure className="not-prose my-6 flex flex-col gap-4 rounded-xl border border-border p-4">
      <figcaption className="flex flex-col gap-1">
        <span className="text-sm font-medium">{title}</span>
        {description ? <span className="text-xs text-muted-foreground">{description}</span> : null}
      </figcaption>
      <ul className="flex flex-col gap-2">
        {data.map(({ label, value, display }) => (
          <li
            key={label}
            className="grid grid-cols-[6rem_1fr] items-center gap-3 text-xs sm:grid-cols-[8rem_1fr]"
          >
            <span className="text-pretty text-muted-foreground tabular-nums">{label}</span>
            {/* A long label wraps under its bar on a phone instead of being cut off. */}
            <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
              {value > 0 ? (
                <span
                  aria-hidden
                  className="h-2 shrink-0 rounded-full bg-brand"
                  style={{ width: `${Math.min(1, value / full) * 70}%` }}
                />
              ) : null}
              <span className="text-pretty text-foreground tabular-nums">{display ?? value}</span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  )
}
