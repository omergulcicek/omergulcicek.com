import { createElement, useEffect } from "react"
import type { RefObject } from "react"

import { createRoot } from "react-dom/client"
import type { Root } from "react-dom/client"

import { DEMO_LOADERS } from "@/features/blog/components/demos/demo-loaders"
import { DEMO_NAMES } from "@/features/blog/constants/demos.constants"
import { isLocale } from "@/paraglide/runtime.js"

/**
 * Starts the demos in the static HTML of a post. Each gets a root of its own, which draws the same
 * markup the server did, so nothing moves on the page.
 */
export function usePostDemos(ref: RefObject<HTMLElement | null>, html: string) {
  useEffect(() => {
    const places = ref.current?.querySelectorAll<HTMLElement>("[data-demo]") ?? []
    const roots: Root[] = []
    let isGone = false

    async function start(place: HTMLElement, index: number) {
      const { demo, locale } = place.dataset
      const name = DEMO_NAMES.find((item) => item === demo)
      if (!name || !isLocale(locale)) return

      try {
        const Demo = await DEMO_LOADERS[name]()
        if (isGone) return
        // The prefix keeps the ids of two demos on one page apart.
        const root = createRoot(place, { identifierPrefix: `demo-${index}-` })
        root.render(createElement(Demo, { locale }))
        roots.push(root)
      } catch (error) {
        // The static drawing stays, so the post still reads.
        console.error(new Error(`Could not start the ${name} demo`, { cause: error }))
      }
    }
    places.forEach((place, index) => void start(place, index))

    return () => {
      isGone = true
      // React does not allow unmounting a root while it renders another one.
      setTimeout(() => roots.forEach((root) => root.unmount()))
    }
  }, [ref, html])
}
