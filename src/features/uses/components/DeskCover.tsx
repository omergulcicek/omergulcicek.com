import { useId } from "react"

import { useCoverReplay } from "@/hooks/use-cover-replay"
import { useSeen } from "@/hooks/use-seen"

import { DeskDock } from "@/features/uses/components/DeskDock"
import { DeskHeadset } from "@/features/uses/components/DeskHeadset"
import { DeskKeyboard } from "@/features/uses/components/DeskKeyboard"
import { DeskLaptop } from "@/features/uses/components/DeskLaptop"
import { DeskMonitor } from "@/features/uses/components/DeskMonitor"
import { DeskMouse } from "@/features/uses/components/DeskMouse"
import { DESK_COVER_MS, DESK_TOOLS } from "@/features/uses/constants/desk-tools.constants"
import * as m from "@/paraglide/messages.js"

/**
 * The desk with everything on the hardware list, in its real proportions. It starts in the dark; each
 * key that is pressed lights up in a tool's color, types its name and sends its logo to the dock.
 */
export function DeskCover() {
  const id = useId()
  const { ref, seen, markSeen } = useSeen<HTMLDivElement>()
  const { playing, onPointerEnter } = useCoverReplay({
    played: seen,
    duration: DESK_COVER_MS,
    onPlay: markSeen
  })

  return (
    <div
      ref={ref}
      role="img"
      aria-label={m.uses_cover_alt()}
      data-playing={playing}
      onPointerEnter={onPointerEnter}
      className="desk-cover relative aspect-3/2 overflow-hidden rounded-xl select-none after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:ring-1 after:ring-foreground/10 after:ring-inset sm:aspect-video"
    >
      <svg
        aria-hidden
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMid slice"
        className="size-full"
      >
        <defs>
          <linearGradient id={`${id}-desk`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="oklch(0.25 0.014 60)" />
            <stop offset="1" stopColor="oklch(0.31 0.018 60)" />
          </linearGradient>
          <linearGradient id={`${id}-wallpaper`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="oklch(0.34 0.05 262)" />
            <stop offset="1" stopColor="oklch(0.24 0.04 285)" />
          </linearGradient>
          <radialGradient id={`${id}-halo`}>
            <stop offset="0" stopColor="oklch(0.62 0.07 265)" stopOpacity="0.55" />
            <stop offset="1" stopColor="oklch(0.62 0.07 265)" stopOpacity="0" />
          </radialGradient>
          {DESK_TOOLS.map(({ name, color }, level) => (
            <radialGradient key={name} id={`${id}-glow-${level}`}>
              <stop offset="0" stopColor={color} stopOpacity="0.75" />
              <stop offset="0.45" stopColor={color} stopOpacity="0.22" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>

        <rect width="640" height="360" fill="oklch(0.2 0.004 260)" />
        <ellipse
          className="desk-screen"
          cx="320"
          cy="108"
          rx="300"
          ry="170"
          fill={`url(#${id}-halo)`}
        />
        <rect y="206" width="640" height="154" fill={`url(#${id}-desk)`} />
        <path d="M0 206H640" stroke="oklch(1 0 0 / 0.09)" />
        <ellipse
          className="desk-screen"
          cx="320"
          cy="262"
          rx="250"
          ry="52"
          fill={`url(#${id}-halo)`}
        />

        <g className="desk-center">
          <DeskMonitor wallpaperId={`${id}-wallpaper`} />
        </g>
        <g className="desk-laptop">
          <DeskLaptop />
        </g>
        <g className="desk-headset">
          <DeskHeadset />
        </g>
        <DeskMouse />

        <rect className="desk-night" width="640" height="360" fill="oklch(0.12 0.004 260)" />

        <g className="desk-center">
          <DeskKeyboard glowId={`${id}-glow`} />
          <DeskDock />
        </g>
      </svg>
    </div>
  )
}
