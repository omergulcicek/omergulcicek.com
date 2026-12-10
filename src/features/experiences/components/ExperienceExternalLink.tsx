import type { ReactNode } from "react"

import { ArrowUpRightIcon } from "lucide-react"

/** A link out of the site, underlined on hover, with an arrow that nudges up and right. */
export function ExperienceExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-0.5 underline-offset-4 hover:underline"
    >
      {children}
      <ArrowUpRightIcon
        aria-hidden
        className="size-3.5 text-muted-foreground transition-[translate] duration-150 ease-out motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
      />
    </a>
  )
}
