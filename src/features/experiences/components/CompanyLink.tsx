import type { ReactNode } from "react"

import { ArrowUpRightIcon } from "lucide-react"

import * as m from "@/paraglide/messages.js"

type CompanyLinkProps = {
  /** Without an address the name stays plain text. */
  href?: string
  children: ReactNode
}

/** The name of a company or brand, linked to its own site. */
export function CompanyLink({ href, children }: CompanyLinkProps) {
  if (!href) return children

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group/link inline-flex items-center gap-1 rounded-sm transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      {children}
      <ArrowUpRightIcon
        aria-hidden
        className="size-3.5 shrink-0 text-muted-foreground transition-[translate,color] duration-150 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-foreground motion-reduce:transition-none"
      />
      <span className="sr-only">({m.projects_opens_new_tab()})</span>
    </a>
  )
}
