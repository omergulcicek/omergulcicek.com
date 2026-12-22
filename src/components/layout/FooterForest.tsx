import { formatSakaryaTime, getSakaryaSky } from "@/helpers/sakarya-sky"

import { useCurrentMinute } from "@/hooks/use-current-minute"
import { useOffscreen } from "@/hooks/use-offscreen"

import { ForestBirds, ForestFoxes } from "@/components/layout/ForestAnimals"
import * as m from "@/paraglide/messages.js"

const GROUND = 72
const SKY = { left: 24, width: 250, low: 26, height: 18 }

type Tree = { x: number; height: number }

const FAR_TREES: readonly Tree[] = [
  { x: 14, height: 30 },
  { x: 38, height: 38 },
  { x: 66, height: 33 },
  { x: 88, height: 42 },
  { x: 121, height: 31 },
  { x: 143, height: 37 },
  { x: 178, height: 28 },
  { x: 204, height: 34 },
  { x: 246, height: 25 },
  { x: 292, height: 21 }
]

const NEAR_TREES: readonly Tree[] = [
  { x: 10, height: 38 },
  { x: 29, height: 48 },
  { x: 52, height: 42 },
  { x: 76, height: 30 },
  { x: 104, height: 46 },
  { x: 132, height: 27 },
  { x: 160, height: 39 },
  { x: 190, height: 24 },
  { x: 224, height: 32 },
  { x: 268, height: 20 },
  { x: 318, height: 15 }
]

/** A fir of three tiers on a short trunk. */
function getTreePath({ x, height }: Tree) {
  const top = GROUND - height
  const at = (part: number) => top + height * part
  const half = height * 0.24
  return [
    `M${x} ${top}`,
    `L${x + half * 0.55} ${at(0.36)}H${x + half * 0.25}`,
    `L${x + half * 0.8} ${at(0.63)}H${x + half * 0.35}`,
    `L${x + half} ${at(0.9)}H${x + 1}V${GROUND}H${x - 1}V${at(0.9)}H${x - half}`,
    `L${x - half * 0.35} ${at(0.63)}H${x - half * 0.8}`,
    `L${x - half * 0.25} ${at(0.36)}H${x - half * 0.55}Z`
  ].join("")
}

const FAR_PATH = FAR_TREES.map(getTreePath).join("")
const NEAR_PATH = NEAR_TREES.map(getTreePath).join("")

/**
 * The forest Ömer lives in, standing on the footer's line, with the time there. The sun or the moon
 * is where it would be now. Until the page knows the time it is night, and nothing moves in later.
 * Now and then birds visit it by day and foxes at night.
 */
export function FooterForest() {
  const minute = useCurrentMinute()
  const { ref, offscreen } = useOffscreen<SVGSVGElement>()
  const sky = minute === null ? null : getSakaryaSky(minute)

  return (
    <div className="flex items-end justify-between gap-4">
      <svg
        ref={ref}
        viewBox={`0 0 340 ${GROUND}`}
        preserveAspectRatio="xMinYMax slice"
        aria-hidden
        className="footer-forest h-18 min-w-0 flex-1 sm:flex-none sm:basis-85"
        data-day={sky?.isDay ?? false}
        data-offscreen={offscreen}
      >
        {sky && (
          <circle
            cx={SKY.left + SKY.width * sky.progress}
            cy={SKY.low - SKY.height * Math.sin(Math.PI * sky.progress)}
            r="5.5"
            className="light"
          />
        )}
        <path d={FAR_PATH} className="far" />
        {sky && !sky.isDay && <ForestFoxes ground={GROUND} />}
        <path d={NEAR_PATH} className="near" />
        {sky?.isDay && <ForestBirds />}
      </svg>
      <p className="pb-3 text-right tabular-nums">
        {minute !== null && m.footer_local_time({ time: formatSakaryaTime(minute) })}
      </p>
    </div>
  )
}
