import { useEffect, useState } from "react"
import type { PointerEvent } from "react"

/** The covers' longest way back to the start in their styles, and a short rest there. */
const REWIND_MS = 850

type CoverReplayOptions = {
  /** The cover's animation has started: it plays once and stays at its last frame. */
  played: boolean
  /** How long the animation takes in ms. */
  duration: number
  /** Called on hover when the cover has not played yet. */
  onPlay: () => void
}

/**
 * The life of a drawn cover: it plays, rests at its last frame and starts over on hover.
 * `playing` and `resting` go to the `data-playing` and `data-resting` attributes its styles read.
 */
export function useCoverReplay({ played, duration, onPlay }: CoverReplayOptions) {
  const [phase, setPhase] = useState<"playing" | "done" | "rewinding">("playing")

  useEffect(() => {
    if (!played || phase === "done") return

    const timer =
      phase === "playing"
        ? setTimeout(() => setPhase("done"), duration)
        : setTimeout(() => setPhase("playing"), REWIND_MS)
    return () => clearTimeout(timer)
  }, [played, phase, duration])

  // Hovering plays a cover that is still waiting for its turn at once. A finished one goes back to
  // its first frame, then starts over. An animation that is still running is left alone.
  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return
    if (!played) onPlay()
    else if (phase === "done") setPhase("rewinding")
  }

  return {
    playing: played && phase !== "rewinding",
    resting: played && phase === "done",
    onPointerEnter
  }
}
