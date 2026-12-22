import { useEffect, useRef, useState } from "react"

const VISIBLE_RATIO = 0.5

/** Turns true once half of the element has scrolled into view, and stays true. */
export function useSeen<T extends Element>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (seen || !ref.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some(({ isIntersecting }) => isIntersecting)) setSeen(true)
      },
      { threshold: VISIBLE_RATIO }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [seen])

  return { ref, seen, markSeen: () => setSeen(true) }
}
