import { useEffect, useRef } from "react"

/** The same gate as `.card-lift`: a real pointer that hovers, and motion allowed. */
const TILT_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"

/** Largest turn on each axis, in degrees; gitscout.io uses the same values. */
const MAX_TILT_X = 8
const MAX_TILT_Y = 10

const PROPERTIES = ["--card-mx", "--card-my", "--rx", "--ry"] as const

const clamp = (value: number) => Math.min(1, Math.max(0, value))

/** How much of the card must be on screen before its light sweeps across it. */
const SWEEP_THRESHOLD = 0.6

/**
 * Turns a card toward the pointer and moves its light along, as on gitscout.io. The position
 * goes to CSS variables once per frame, without React state, so a moving pointer never
 * re-renders the card. The one sweep of light waits until the card is in view: a card far
 * down a post would otherwise play it before anyone scrolls there.
 */
export function useCardTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        node.dataset.sweep = ""
        observer.disconnect()
      },
      { threshold: SWEEP_THRESHOLD }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const node = ref.current
    if (!node || !window.matchMedia(TILT_QUERY).matches) return

    let frame = 0
    let point: { x: number; y: number } | null = null

    const apply = () => {
      frame = 0
      if (!point) return
      const rect = node.getBoundingClientRect()
      const x = clamp((point.x - rect.left) / rect.width)
      const y = clamp((point.y - rect.top) / rect.height)
      node.style.setProperty("--card-mx", `${(x * 100).toFixed(1)}%`)
      node.style.setProperty("--card-my", `${(y * 100).toFixed(1)}%`)
      node.style.setProperty("--rx", `${((0.5 - y) * 2 * MAX_TILT_X).toFixed(2)}deg`)
      node.style.setProperty("--ry", `${((x - 0.5) * 2 * MAX_TILT_Y).toFixed(2)}deg`)
    }

    const move = (event: PointerEvent) => {
      point = { x: event.clientX, y: event.clientY }
      node.dataset.tilting = ""
      frame ||= requestAnimationFrame(apply)
    }

    const leave = () => {
      point = null
      cancelAnimationFrame(frame)
      frame = 0
      delete node.dataset.tilting
      for (const property of PROPERTIES) node.style.removeProperty(property)
    }

    node.addEventListener("pointermove", move, { passive: true })
    node.addEventListener("pointerleave", leave)
    return () => {
      node.removeEventListener("pointermove", move)
      node.removeEventListener("pointerleave", leave)
      leave()
    }
  }, [])

  return ref
}
