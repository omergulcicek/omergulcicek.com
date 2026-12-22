import { useSyncExternalStore } from "react"

const MINUTE_MS = 60_000

function subscribe(onChange: () => void) {
  // Checked more often than it changes, so the clock is never far behind.
  const timer = setInterval(onChange, 5000)
  return () => clearInterval(timer)
}

/** The current minute as a timestamp. It is null in the server's HTML, which may be days old. */
export function useCurrentMinute() {
  return useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / MINUTE_MS) * MINUTE_MS,
    () => null
  )
}
