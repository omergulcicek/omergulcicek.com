import type { ReactNode } from "react"

type ArchiveCoverProps = {
  /** The drawing, on a canvas of 240 by 120 units. The year and the stars take its top corners. */
  children: ReactNode
  /** The project's own color. The background is a dark shade of it. */
  tint: string
}

/**
 * Plays the drawing when its card is hovered or gets keyboard focus. `data-playing` stays until the
 * drawing's own animations have ended, so leaving the card or coming back never cuts or restarts them.
 */
function playWithCard(frame: HTMLDivElement) {
  const card = frame.closest("a")
  if (!card) return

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
    if (card.matches(":focus-visible")) void play()
  }

  card.addEventListener("pointerenter", onPointerEnter)
  card.addEventListener("focus", onFocus)
  return () => {
    card.removeEventListener("pointerenter", onPointerEnter)
    card.removeEventListener("focus", onFocus)
  }
}

/** The picture above an archived project. Decorative: the title names the project. */
export function ArchiveCover({ children, tint }: ArchiveCoverProps) {
  return (
    <div
      ref={playWithCard}
      aria-hidden
      className="archive-cover relative aspect-2/1 overflow-hidden rounded-xl select-none after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:ring-1 after:ring-foreground/10 after:ring-inset"
      style={{ "--tint": tint }}
    >
      <svg viewBox="0 0 240 120" fill="none" className="size-full">
        {children}
      </svg>
    </div>
  )
}
