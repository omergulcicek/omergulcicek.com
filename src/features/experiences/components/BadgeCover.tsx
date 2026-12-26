import { useOffscreen } from "@/hooks/use-offscreen"

import { HangingBadge } from "@/features/experiences/components/HangingBadge"
import { getExperiences } from "@/features/experiences/constants/experiences.constants"
import { getBadges } from "@/features/experiences/helpers/get-badges"

/**
 * The badges of every role on one rail, moved by a light draft now and then. Decorative, because
 * the list below says the same.
 */
export function BadgeCover() {
  const { ref, offscreen } = useOffscreen<HTMLDivElement>()

  return (
    <div
      ref={ref}
      aria-hidden
      data-paused={offscreen}
      className="badge-cover relative aspect-3/2 overflow-hidden rounded-xl select-none after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:ring-1 after:ring-foreground/10 after:ring-inset sm:aspect-video"
    >
      <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className="size-full">
        <rect width="640" height="360" fill="oklch(0.2 0.004 260)" />
        {/* The rail: its lit upper edge, its front and the shadow under it. */}
        <rect y="24" width="640" height="20" fill="oklch(0.29 0.018 60)" />
        <rect y="24" width="640" height="3" fill="oklch(0.38 0.022 60)" />
        <rect y="44" width="640" height="3" fill="oklch(0 0 0 / 0.3)" />
        <rect y="47" width="640" height="5" fill="oklch(0 0 0 / 0.14)" />
        {getBadges(getExperiences()).map((badge) => (
          <HangingBadge key={badge.id} badge={badge} />
        ))}
      </svg>
    </div>
  )
}
