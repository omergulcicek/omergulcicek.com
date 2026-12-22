import { useEffect } from "react"

import { useRouterState } from "@tanstack/react-router"

import { env } from "@/env"

const SCRIPT_ID = "google-analytics"

/** Google reads only real `arguments` objects from the queue and silently skips arrays. */
const gtag: (...args: unknown[]) => void = function () {
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push(arguments)
}

function sendPageView() {
  gtag("event", "page_view", {
    page_location: window.location.href,
    page_title: document.title
  })
}

function load(gaId: string) {
  if (document.getElementById(SCRIPT_ID)) return

  gtag("js", new Date())
  // Page views are sent by hand: this first one, then one for each page opened in the app.
  gtag("config", gaId, { send_page_view: false })
  sendPageView()

  const script = document.createElement("script")
  script.id = SCRIPT_ID
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
  document.head.append(script)
}

/** Google Analytics 4, in the live build only. The script waits until the browser is idle. */
export function GoogleAnalytics({
  gaId = import.meta.env.PROD ? env.VITE_GA_ID : undefined
}: {
  gaId?: string
}) {
  const pathname = useRouterState({ select: (state) => state.resolvedLocation?.pathname })

  useEffect(() => {
    if (!gaId) return

    // Safari has no requestIdleCallback.
    if (!("requestIdleCallback" in window)) {
      const timer = globalThis.setTimeout(() => load(gaId), 2000)
      return () => globalThis.clearTimeout(timer)
    }
    const idle = window.requestIdleCallback(() => load(gaId), { timeout: 3000 })
    return () => window.cancelIdleCallback(idle)
  }, [gaId])

  // Before the script is there, `load` sends the view itself.
  useEffect(() => {
    if (gaId && pathname && document.getElementById(SCRIPT_ID)) sendPageView()
  }, [gaId, pathname])

  return null
}
