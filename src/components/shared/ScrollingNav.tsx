import { useEffect, useRef } from "react"
import type { FocusEvent, ReactNode } from "react"

import { useRouter } from "@tanstack/react-router"
import { cn } from "cn"

type ScrollingNavProps = {
  label: string
  className?: string
  /** `li` elements with one link each. */
  children: ReactNode
}

/** Only the row scrolls; `scrollIntoView` could move the page too. */
function centerLink(nav: HTMLElement, link: HTMLElement) {
  nav.scrollLeft = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2
}

/** One row of links. When it does not fit, it scrolls sideways and fades at the edges that hide links. */
export function ScrollingNav({ label, className, children }: ScrollingNavProps) {
  const navRef = useRef<HTMLElement>(null)
  const router = useRouter()

  // After a navigation the router puts the row back where it was on the last page, and its own
  // `onRendered` listener runs first. An effect on the pathname would run before that and be undone.
  useEffect(() => {
    const centerCurrentLink = () => {
      const nav = navRef.current
      const current = nav?.querySelector<HTMLElement>("[aria-current=page]")
      if (nav && current) centerLink(nav, current)
    }

    centerCurrentLink()
    return router.subscribe("onRendered", centerCurrentLink)
  }, [router])

  // Browsers leave a half hidden link where it is when the keyboard reaches it. A pointer press
  // must not move the link away from under the pointer.
  const onFocus = ({ currentTarget, target }: FocusEvent<HTMLElement>) => {
    if (target !== currentTarget && target.matches(":focus-visible")) {
      centerLink(currentTarget, target)
    }
  }

  return (
    <nav
      ref={navRef}
      aria-label={label}
      onFocus={onFocus}
      // The padding keeps the focus rings and the dashes inside the scrolling box.
      className={cn(
        "relative no-scrollbar min-w-0 scroll-fade-x overflow-x-auto p-1 [--scroll-fade-reveal:--spacing(4)] scroll-fade-8",
        className
      )}
    >
      <ul className="flex w-max items-center gap-4">{children}</ul>
    </nav>
  )
}
