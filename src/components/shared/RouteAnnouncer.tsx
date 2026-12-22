import { useEffect, useState } from "react"

import { useRouter } from "@tanstack/react-router"

/** Long enough for the new page's title to reach the document. */
const TITLE_DELAY = 100

/** Tells screen readers which page opened, as the browser does when a page fully loads. */
export function RouteAnnouncer() {
  const router = useRouter()
  const [title, setTitle] = useState("")

  useEffect(() => {
    let timer: number | undefined
    // A filter only changes the search params and has its own status.
    const unsubscribe = router.subscribe("onRendered", ({ fromLocation, pathChanged }) => {
      if (!fromLocation || !pathChanged) return
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setTitle(document.title), TITLE_DELAY)
    })

    return () => {
      unsubscribe()
      window.clearTimeout(timer)
    }
  }, [router])

  return (
    <p role="status" className="sr-only">
      {title}
    </p>
  )
}
