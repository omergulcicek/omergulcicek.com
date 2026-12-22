import { ArrowUpRightIcon } from "lucide-react"
import { cn } from "cn"

import type { UsesItem } from "@/features/uses/types/uses.types"
import * as m from "@/paraglide/messages.js"

/** One tool: its icon, name and a short note. The whole row is the link when it has one. */
export function UsesItemRow({ item }: { item: UsesItem }) {
  const { name, icon: Icon, note, href } = item

  const content = (
    <>
      <span
        aria-hidden
        className="grid size-11 shrink-0 place-items-center rounded-lg bg-card transition-colors duration-150 ease-out group-hover:bg-accent"
      >
        <Icon className="size-5.5" />
      </span>
      <span className="flex min-h-11 min-w-0 flex-col justify-center gap-0.5">
        <span className="flex items-center gap-1 text-[0.9375rem] font-medium">
          {name}
          {href && (
            <>
              <ArrowUpRightIcon
                aria-hidden
                className="size-3.5 shrink-0 text-muted-foreground transition-[translate,color] duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none"
              />
              <span className="sr-only">({m.projects_opens_new_tab()})</span>
            </>
          )}
        </span>
        {note && <span className="text-sm text-balance text-muted-foreground">{note()}</span>}
      </span>
    </>
  )

  const className = "flex items-start gap-3.5"
  if (!href) return <div className={className}>{content}</div>

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        className,
        "group rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      )}
    >
      {content}
    </a>
  )
}
