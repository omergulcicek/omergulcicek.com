import { useState } from "react"
import type { PointerEvent } from "react"

import { cn } from "cn"

import type { Badge } from "@/features/experiences/helpers/get-badges"

const CARD = { width: 90, height: 112, logo: 50 }

type HangingBadgeProps = { badge: Badge }

/**
 * One badge on its peg. The peg is the origin the badge swings around, and the clip is the one
 * the card is tilted around. The draft and the mouse move a group of their own, so they add up.
 */
export function HangingBadge({ badge }: HangingBadgeProps) {
  const { logos, color, year, since, level, x, lanyard, tilt } = badge
  const [nudged, setNudged] = useState(false)

  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType === "mouse") setNudged(true)
  }

  return (
    <g
      className="badge"
      style={{ "--level": level, "--x": `${x}px`, "--y": `${lanyard}px`, "--tilt": `${tilt}deg` }}
    >
      <circle r="5" fill="oklch(0.42 0.03 60)" />
      <circle r="5" cy="-1" fill="oklch(0.5 0.035 60)" />
      <g className="badge-breeze">
        <g className="badge-nudge" data-nudged={nudged} onAnimationEnd={() => setNudged(false)}>
          <Lanyard length={lanyard} color={color} />
          <g className="badge-clip">
            <g className="badge-card">
              <Card logos={logos} year={year} since={since} />
            </g>
          </g>
        </g>
      </g>
      {/* It stays still, so a card that swings away from the mouse does not start over. */}
      <g className="badge-clip">
        <rect
          className="badge-card"
          x={-CARD.width / 2}
          y="6"
          width={CARD.width}
          height={CARD.height}
          fill="transparent"
          pointerEvents="all"
          onPointerEnter={onPointerEnter}
        />
      </g>
    </g>
  )
}

type LanyardProps = { length: number; color: string }

/** A ribbon laid over the peg, its two ends held together by a metal crimp. */
function Lanyard({ length, color }: LanyardProps) {
  const end = length - 5
  const left = `C-8 ${end * 0.4} -5 ${end * 0.8} -1 ${end}`
  const right = `C8 ${end * 0.4} 5 ${end * 0.8} 1 ${end}`

  return (
    <>
      <g fill="none" stroke={color} strokeWidth="4">
        <path d={`M6 0 ${right}`} />
        <path d={`M6 0 ${right}`} stroke="oklch(0 0 0 / 0.32)" />
        <path d={`M6 0A6 6 0 0 0 -6 0 ${left}`} />
      </g>
      <rect x="-4" y={end - 4} width="8" height="7" rx="1.5" fill="oklch(0.72 0.006 260)" />
    </>
  )
}

type CardProps = Pick<Badge, "logos" | "year" | "since">

function Card({ logos, year, since }: CardProps) {
  const { width, height, logo } = CARD
  const [first, second] = logos

  return (
    <>
      {/* The shadow on the wall behind, softer towards its edge. */}
      <g fill="oklch(0 0 0 / 0.2)">
        <rect x={-width / 2 + 1} y="8" width={width + 6} height={height + 6} rx="12" />
        <rect x={-width / 2 + 3} y="10" width={width + 2} height={height + 2} rx="10" />
      </g>
      <rect x={-width / 2} y="6" width={width} height={height} rx="9" fill="oklch(0.94 0.006 85)" />
      <rect x="-11" y="12" width="22" height="5" rx="2.5" fill="oklch(0.22 0.004 260)" />
      {/* The hook goes through the slot. */}
      <path
        d="M0 -2V4M-4 14V7.5A3.5 3.5 0 0 1 3.5 7.5V14"
        fill="none"
        stroke="oklch(0.72 0.006 260)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <g className={cn("badge-logo", second && "badge-logos")}>
        {second ? (
          <>
            <Logo src={first} x={-15} y={-11} size={logo * 0.72} turn={-8} />
            <Logo src={second} x={15} y={11} size={logo * 0.72} turn={8} />
          </>
        ) : (
          <Logo src={first} size={logo} />
        )}
      </g>
      <text
        className="badge-year"
        y={since ? 106 : 107}
        textAnchor="middle"
        // The longer text is set smaller, to stay inside the card.
        fontSize={since ? 10 : 13}
        fontWeight="500"
        fill="oklch(0.36 0.006 260)"
      >
        {since ?? year}
      </text>
    </>
  )
}

type LogoProps = { src: string; size: number; x?: number; y?: number; turn?: number }

/** The dark tile shows behind the logos that have no background of their own. */
function Logo({ src, size, x = 0, y = 0, turn = 0 }: LogoProps) {
  const box = { x: -size / 2, y: -size / 2, width: size, height: size }

  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <rect {...box} rx={size * 0.2} fill="oklch(0.2 0.004 260)" />
      <image {...box} href={src} style={{ clipPath: `inset(0 round ${size * 0.2}px)` }} />
    </g>
  )
}
