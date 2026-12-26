import type { ReactNode } from "react"

/** A shape a post draws with CSS. On a light surface, since a dark shadow is lost on a dark one. */
export function PostShape({ children }: { children: ReactNode }) {
  return (
    <figure className="not-prose grid place-items-center rounded-xl bg-foreground py-6">
      {children}
    </figure>
  )
}
