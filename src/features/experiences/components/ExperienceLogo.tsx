import { cn } from "cn"

import type { Experience } from "@/features/experiences/types/experience.types"

type ExperienceLogoProps = { logos: Experience["logos"] }

/**
 * Two thin rings around the logo with the page showing between them, 4px in all. The gap is
 * painted in the page color, so of two overlapping logos the front one cuts out the back one.
 */
const RINGS_CLASS =
  "bg-card outline-1 outline-foreground/30 ring-1 ring-border ring-offset-3 ring-offset-background"

/**
 * A company logo, decorative because the name stands beside it. Two logos lean away from each
 * other and overlap around the same box, so every entry keeps its place on the line.
 */
export function ExperienceLogo({ logos }: ExperienceLogoProps) {
  const [first, second] = logos

  if (!second) {
    return (
      <img
        src={first}
        alt=""
        width={32}
        height={32}
        className={cn("m-1 size-8 rounded-md", RINGS_CLASS)}
      />
    )
  }

  return (
    <div className="relative size-10">
      <img
        src={first}
        alt=""
        width={22}
        height={22}
        className={cn("absolute top-1 -left-0.5 size-5.5 -rotate-8 rounded-sm", RINGS_CLASS)}
      />
      <img
        src={second}
        alt=""
        width={22}
        height={22}
        className={cn("absolute -right-0.5 bottom-1 size-5.5 rotate-8 rounded-sm", RINGS_CLASS)}
      />
    </div>
  )
}
