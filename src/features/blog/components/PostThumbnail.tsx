import type { ReactNode } from "react"

import { cn } from "cn"

/** Padding on every side of the 44 unit canvas: 14 of 72, or 19.4% of the frame. */
const VIEW_BOX = "-14 -14 72 72"

type PostThumbnailProps = {
  /** The drawing, on a 44 by 44 canvas. The frame adds the safe area around it. */
  children: ReactNode
  className?: string
}

/**
 * Plays the drawing when its row (or the card marked for it) is hovered or gets keyboard focus. `data-playing` stays until the
 * drawing's own animations have ended, so leaving the row or coming back never cuts or restarts them.
 */
function playWithRow(frame: HTMLSpanElement) {
  const row = frame.closest<HTMLElement>("a, [data-plays-thumbnail]")
  // A draft's row is no link. Without a cleanup, React would call this again with null.
  if (!row) return () => undefined

  const play = async () => {
    if (frame.dataset.playing) return
    frame.dataset.playing = "true"
    // With reduced motion there are none, and this ends at once.
    const animations = frame.getAnimations({ subtree: true })
    await Promise.allSettled(animations.map(({ finished }) => finished))
    delete frame.dataset.playing
  }
  const onPointerEnter = ({ pointerType }: PointerEvent) => {
    if (pointerType === "mouse") void play()
  }
  const onFocus = () => {
    if (row.matches(":focus-visible")) void play()
  }

  row.addEventListener("pointerenter", onPointerEnter)
  row.addEventListener("focus", onFocus)
  return () => {
    row.removeEventListener("pointerenter", onPointerEnter)
    row.removeEventListener("focus", onFocus)
  }
}

/**
 * The square frame every post thumbnail shares, as tall as a one-line title with a one-line
 * description (24 + 4 + 20 px). Decorative: the title beside it names the post.
 */
export function PostThumbnail({ children, className }: PostThumbnailProps) {
  return (
    <span
      ref={playWithRow}
      aria-hidden
      className={cn(
        "post-thumbnail block size-12 overflow-hidden rounded-md bg-card select-none after:pointer-events-none after:absolute after:inset-0 after:rounded-md after:ring-1 after:ring-foreground/10 after:ring-inset",
        className
      )}
    >
      <svg viewBox={VIEW_BOX} fill="none" className="size-full">
        {children}
      </svg>
    </span>
  )
}
