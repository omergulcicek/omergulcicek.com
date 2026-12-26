import type { ReactNode } from "react"

import type { DemoName } from "@/features/blog/constants/demos.constants"
import type { Locale } from "@/paraglide/runtime.js"

type IslandProps = {
  name: DemoName
  locale: Locale
  /** The demo as the server draws it, so it is on the page before its script loads. */
  children: ReactNode
}

/** A place in the static HTML of a post where `usePostDemos` starts an interactive component. */
export function Island({ name, locale, children }: IslandProps) {
  return (
    <div className="not-prose" data-demo={name} data-locale={locale}>
      {children}
    </div>
  )
}
