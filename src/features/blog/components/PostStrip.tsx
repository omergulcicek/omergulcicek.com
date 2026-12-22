import type { ReactNode } from "react"

import { cn } from "cn"

import { useOffscreen } from "@/hooks/use-offscreen"

type PostStripProps = {
  className: string
  children: ReactNode
}

/** The low decorative frame at the top of a post list. Its animations wait while it is off the screen. */
export function PostStrip({ className, children }: PostStripProps) {
  const { ref, offscreen } = useOffscreen<HTMLDivElement>()

  return (
    <div
      ref={ref}
      aria-hidden
      data-offscreen={offscreen}
      className={cn(
        "post-strip relative h-22 overflow-hidden rounded-xl select-none after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:ring-1 after:ring-foreground/10 after:ring-inset sm:h-28",
        className
      )}
    >
      {children}
    </div>
  )
}
