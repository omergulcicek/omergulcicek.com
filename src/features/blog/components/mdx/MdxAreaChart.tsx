type Point = { year: string; count: number }

type MdxAreaChartProps = {
  title: string
  description?: string
  data: readonly Point[]
  /**
   * For a ranking, where a smaller number is better: the smallest value sits at the top and
   * the scale spans only the values' own range.
   */
  inverted?: boolean
  locale: string
}

const WIDTH = 640
const HEIGHT = 220
const PAD = { top: 28, right: 16, bottom: 28, left: 16 }

/** A point's place in percent of the chart box, for labels laid over the SVG. */
function percent(value: number, total: number) {
  return `${(value / total) * 100}%`
}

/**
 * `<ChartAreaLinear>`: a small area chart drawn as static SVG on the server, so a post needs
 * no chart library. The labels are HTML on top of the SVG, so they keep their text size when
 * the chart shrinks on a phone. The values are also listed for screen readers, since a
 * picture of a chart says nothing to them.
 */
export function MdxAreaChart({
  title,
  description,
  data,
  inverted = false,
  locale
}: MdxAreaChartProps) {
  const values = data.map((point) => point.count)
  const max = Math.max(1, ...values)
  const min = Math.min(...values)
  const range = Math.max(1, max - min)
  const innerWidth = WIDTH - PAD.left - PAD.right
  const innerHeight = HEIGHT - PAD.top - PAD.bottom
  const step = data.length > 1 ? innerWidth / (data.length - 1) : 0

  const points = data.map((point, index) => ({
    ...point,
    x: PAD.left + index * step,
    y: inverted
      ? PAD.top + ((point.count - min) / range) * innerHeight
      : PAD.top + innerHeight - (point.count / max) * innerHeight
  }))
  const line = points.map(({ x, y }, index) => `${index === 0 ? "M" : "L"}${x},${y}`).join(" ")
  const first = points[0]
  const last = points.at(-1)
  const baseline = PAD.top + innerHeight
  const area = first && last ? `${line} L${last.x},${baseline} L${first.x},${baseline} Z` : ""

  return (
    <figure className="not-prose my-6 flex flex-col gap-4 rounded-xl border border-border p-4">
      <figcaption className="flex flex-col gap-1">
        <span className="text-sm font-medium">{title}</span>
        {description ? <span className="text-xs text-muted-foreground">{description}</span> : null}
      </figcaption>
      <div aria-hidden className="relative">
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="block h-auto w-full overflow-visible">
          <line
            x1={PAD.left}
            x2={WIDTH - PAD.right}
            y1={baseline}
            y2={baseline}
            className="stroke-border"
          />
          {/* A flat tint of the line's color instead of a fade. */}
          <path d={area} className="fill-brand" fillOpacity={0.12} />
          <path
            d={line}
            fill="none"
            className="stroke-brand"
            strokeWidth="1.5"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          {points.map(({ x, y, year }) => (
            <circle
              key={year}
              cx={x}
              cy={y}
              r="3"
              className="fill-background stroke-brand"
              strokeWidth="1.5"
            />
          ))}
        </svg>
        {points.map(({ x, y, year, count }) => (
          <span key={year}>
            <span
              className="absolute -translate-x-1/2 -translate-y-full pb-1.5 text-xs text-foreground tabular-nums"
              style={{ left: percent(x, WIDTH), top: percent(y, HEIGHT) }}
            >
              {count}
            </span>
            <span
              className="absolute bottom-0 -translate-x-1/2 text-xs text-muted-foreground tabular-nums"
              style={{ left: percent(x, WIDTH) }}
            >
              {year}
            </span>
          </span>
        ))}
      </div>
      <ul className="sr-only">
        {data.map(({ year, count }) => (
          <li key={year}>
            {year}: {count.toLocaleString(locale)}
          </li>
        ))}
      </ul>
    </figure>
  )
}
