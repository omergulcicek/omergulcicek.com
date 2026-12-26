import { useEffect, useRef, useState } from "react"

/** True while no part of the element is on the screen, so an endless animation can wait. */
export function useOffscreen<T extends Element>() {
  const ref = useRef<T>(null)
  const [offscreen, setOffscreen] = useState(false)

  useEffect(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver((entries) => {
      const latest = entries.at(-1)
      if (latest) setOffscreen(!latest.isIntersecting)
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, offscreen }
}
