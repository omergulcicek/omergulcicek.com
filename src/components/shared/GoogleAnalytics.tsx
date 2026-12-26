import { useEffect } from "react"

import { env } from "@/env"

const SCRIPT_ID = "google-analytics"

/** Google reads only real `arguments` objects from the queue and silently skips arrays. */
const gtag: (...args: unknown[]) => void = function () {
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push(arguments)
}

function load(gaId: string) {
  if (document.getElementById(SCRIPT_ID)) return

  gtag("js", new Date())
  gtag("config", gaId)

  const script = document.createElement("script")
  script.id = SCRIPT_ID
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
  document.head.append(script)
}

/**
 * Google Analytics 4, in the live build only. The script waits until the browser is idle. Google
 * counts the pages opened in the app by itself, so sending them here would count them twice.
 */
export function GoogleAnalytics({
  gaId = import.meta.env.PROD ? env.VITE_GA_ID : undefined
}: {
  gaId?: string
}) {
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

  return null
}
