import { useSyncExternalStore } from "react"

/** A heading counts as reached once it is this close to the top of the window. */
const REACHED_AT = 120

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true })
  window.addEventListener("resize", onChange)
  return () => {
    window.removeEventListener("scroll", onChange)
    window.removeEventListener("resize", onChange)
  }
}

/** The id of the heading whose section is being read; the first one at the top of the page. */
export function useActiveHeading(ids: readonly string[]) {
  const [firstId] = ids

  return useSyncExternalStore(
    subscribe,
    () =>
      [...ids].reverse().find((id) => {
        const heading = document.getElementById(id)
        return heading !== null && heading.getBoundingClientRect().top <= REACHED_AT
      }) ?? firstId,
    () => firstId
  )
}
