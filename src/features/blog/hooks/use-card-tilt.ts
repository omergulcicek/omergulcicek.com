import { useEffect, useRef } from "react"

const TILT_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"

/** The largest turn on each axis, in degrees, as on gitscout.io. */
const MAX_TILT = { x: 8, y: 10 }

const PROPERTIES = ["--card-mx", "--card-my", "--rx", "--ry"]

/**
 * Turns a card toward the pointer and moves its light along. The position goes to CSS variables
 * once per frame, so a moving pointer never renders the card again.
 */
export function useCardTilt() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const card = ref.current
    if (!card || !window.matchMedia(TILT_QUERY).matches) return

    let frame = 0

    const onMove = ({ clientX, clientY }: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const { left, top, width, height } = card.getBoundingClientRect()
        const x = (clientX - left) / width
        const y = (clientY - top) / height
        card.dataset.tilting = ""
        card.style.setProperty("--card-mx", `${x * 100}%`)
        card.style.setProperty("--card-my", `${y * 100}%`)
        card.style.setProperty("--rx", `${(0.5 - y) * 2 * MAX_TILT.x}deg`)
        card.style.setProperty("--ry", `${(x - 0.5) * 2 * MAX_TILT.y}deg`)
      })
    }
    const onLeave = () => {
      cancelAnimationFrame(frame)
      delete card.dataset.tilting
      for (const property of PROPERTIES) card.style.removeProperty(property)
    }

    card.addEventListener("pointermove", onMove, { passive: true })
    card.addEventListener("pointerleave", onLeave)
    return () => {
      card.removeEventListener("pointermove", onMove)
      card.removeEventListener("pointerleave", onLeave)
      onLeave()
    }
  }, [])

  return ref
}
