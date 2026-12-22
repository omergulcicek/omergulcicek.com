import { cn } from "cn"

import { FigureTitle } from "@/features/blog/components/mdx/FigureTitle"
import type { Locale } from "@/paraglide/runtime.js"

type LineChartProps = {
  title: string
  description?: string
  data: readonly { year: string; count: number }[]
  /** For a ranking, where a smaller number is better and goes on top. */
  inverted?: boolean
  locale: Locale
}

const WIDTH = 672
const HEIGHT = 200
const PADDING = { x: 20, top: 34, bottom: 8 }
/** Room under the lowest place of a ranking, whose number goes below its point. */
const VALLEY_LABEL_SPACE = 24

/**
 * `<ChartAreaLinear>`: a value over time. Every point carries its number, so there is no axis to
 * read from. Counts start at zero and fill the area under the line; a ranking has no zero, so it is
 * only a line between its best and worst place. The numbers are HTML over the SVG and keep their
 * size on a phone. Screen readers get the same data as a table.
 */
export function LineChart({ title, description, data, inverted = false, locale }: LineChartProps) {
  const counts = data.map(({ count }) => count)
  const top = inverted ? Math.min(...counts) : Math.max(...counts)
  const bottom = inverted ? Math.max(...counts) : 0
  const step = (WIDTH - 2 * PADDING.x) / Math.max(1, data.length - 1)
  const baseline = HEIGHT - PADDING.bottom - (inverted ? VALLEY_LABEL_SPACE : 0)

  const points = data.map(({ year, count }, index) => ({
    year,
    count,
    x: PADDING.x + index * step,
    y: PADDING.top + ((count - top) / (bottom - top || 1)) * (baseline - PADDING.top)
  }))
  /** In a valley the line rises on both sides and would cross a number above the point. */
  const isValley = (index: number) => {
    const y = points[index]?.y ?? 0
    return inverted && [points[index - 1], points[index + 1]].every((next) => next && next.y < y)
  }
  const line = `M${points.map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`
  const bestIndex = counts.indexOf(top)

  return (
    <figure className="not-prose flex flex-col gap-3">
      <FigureTitle title={title} description={description} />
      <div aria-hidden className="font-mono text-xs tabular-nums sm:text-mono-sm">
        <div className="relative">
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="block w-full overflow-visible">
            {inverted ? null : (
              <>
                <path
                  d={`${line}V${baseline}H${PADDING.x}Z`}
                  className="fill-brand"
                  fillOpacity={0.1}
                />
                <path d={`M0 ${baseline}H${WIDTH}`} className="stroke-border" />
              </>
            )}
            <path
              d={line}
              pathLength={1}
              fill="none"
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="stroke-brand"
            />
          </svg>
          {points.map(({ x, y, count }, index) => (
            <span
              // A label can repeat, such as a day of two months.
              key={index}
              className="absolute size-0"
              style={{ left: `${(x / WIDTH) * 100}%`, top: `${(y / HEIGHT) * 100}%` }}
            >
              <span
                className={cn(
                  "absolute size-1.5 -translate-1/2 rounded-full ring-3 ring-background",
                  index === bestIndex ? "bg-foreground" : "bg-brand"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 -translate-x-1/2",
                  isValley(index) ? "top-2" : "bottom-2",
                  index === bestIndex ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {count.toLocaleString(locale)}
              </span>
            </span>
          ))}
        </div>
        <div className="relative mt-2 h-5 text-muted-foreground">
          {points.map(({ x, year }, index) => (
            <span
              key={index}
              className="absolute -translate-x-1/2"
              style={{ left: `${(x / WIDTH) * 100}%` }}
            >
              {/* Eleven full years do not fit side by side on a phone. */}
              {year.length === 4 && points.length > 8 ? (
                <>
                  <span className="sm:hidden">’{year.slice(2)}</span>
                  <span className="max-sm:hidden">{year}</span>
                </>
              ) : (
                year
              )}
            </span>
          ))}
        </div>
      </div>
      <table className="sr-only">
        <caption>{title}</caption>
        <tbody>
          {data.map(({ year, count }, index) => (
            <tr key={index}>
              <th scope="row">{year}</th>
              <td>{count.toLocaleString(locale)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
