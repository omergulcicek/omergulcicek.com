import { useEffect, useRef, useState } from "react"

/** The pause between the end of one cover's animation and the start of the next. */
const PAUSE_MS = 500
/** No cover plays this soon after the page opens, so the eye stays on the hero first. */
const OPENING_DELAY_MS = 1750
const VISIBLE_RATIO = 0.4

/**
 * Plays the covers in a list once each, in list order, as they scroll into view. Covers that are
 * visible together wait for each other, and the first one waits for the hero to be read. Put `listRef` on the list; its children are the covers.
 * `play` starts a cover at once; the sequence then skips it.
 *
 * @param covers The covers in list order, with how long each animation takes in ms. Must be a constant.
 */
export function useCoverSequence(covers: readonly { duration: number }[]) {
  const listRef = useRef<HTMLUListElement>(null)
  const startedRef = useRef(new Set<number>())
  const [played, setPlayed] = useState<ReadonlySet<number>>(() => new Set())

  const play = (index: number) => {
    startedRef.current.add(index)
    setPlayed((current) => new Set(current).add(index))
  }

  useEffect(() => {
    if (!listRef.current) return

    const items = [...listRef.current.children]
    const started = startedRef.current
    const waiting = new Set<Element>()
    let timer: ReturnType<typeof setTimeout> | undefined

    const playNext = () => {
      timer = undefined
      const next = items.find((item, index) => waiting.has(item) && !started.has(index))
      if (!next) return

      const index = items.indexOf(next)
      waiting.delete(next)
      observer.unobserve(next)
      started.add(index)
      setPlayed((current) => new Set(current).add(index))
      timer = setTimeout(playNext, (covers[index]?.duration ?? 0) + PAUSE_MS)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) waiting.add(target)
          else waiting.delete(target)
        }
        if (timer === undefined) playNext()
      },
      { threshold: VISIBLE_RATIO }
    )
    for (const item of items) observer.observe(item)
    timer = setTimeout(playNext, OPENING_DELAY_MS)

    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [covers])

  return { listRef, played, play }
}
