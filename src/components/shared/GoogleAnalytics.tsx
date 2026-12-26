import { useEffect } from "react"

import { env } from "@/env"

const SCRIPT_ID = "google-analytics-gtag"

function loadGoogleAnalytics(gaId: string) {
  if (document.getElementById(SCRIPT_ID)) return

  window.dataLayer = window.dataLayer ?? []
  // gtag.js reads only `arguments` objects from the queue, and skips an array.
  window.gtag = function (..._args: unknown[]) {
    window.dataLayer?.push(arguments)
  }
  window.gtag("js", new Date())
  window.gtag("config", gaId)

  const script = document.createElement("script")
  script.id = SCRIPT_ID
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
  document.head.appendChild(script)
}

/**
 * Google Analytics 4 in production builds only. The script loads when the browser is idle, so it
 * never competes with the page. Google counts each client-side navigation by itself (enhanced
 * measurement, page changes from browser history), so sending them here would count them twice.
 */
export function GoogleAnalytics() {
  const gaId = import.meta.env.PROD ? env.VITE_GA_ID : undefined

  useEffect(() => {
    if (!gaId) return

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(() => loadGoogleAnalytics(gaId), { timeout: 3000 })
      return () => window.cancelIdleCallback(idleId)
    }

    const timeoutId = globalThis.setTimeout(() => loadGoogleAnalytics(gaId), 2000)
    return () => globalThis.clearTimeout(timeoutId)
  }, [gaId])

  return null
}
