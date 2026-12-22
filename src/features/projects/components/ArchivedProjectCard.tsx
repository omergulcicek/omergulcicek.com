import { StarIcon } from "lucide-react"

import type { ArchivedProject } from "@/features/projects/types/archived-project.types"
import * as m from "@/paraglide/messages.js"

type ArchivedProjectCardProps = {
  project: ArchivedProject
}

function StarCount({ stars }: Pick<ArchivedProject, "stars">) {
  return (
    <span className="flex items-center gap-1">
      <StarIcon className="size-3 fill-current text-amber-400" />
      {stars}
    </span>
  )
}

export function ArchivedProjectCard({ project }: ArchivedProjectCardProps) {
  const { title, description, href, cover: Cover, year, stars } = project

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group block rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <div className="relative">
        <Cover />
        <div
          aria-hidden
          className="absolute inset-x-2.5 top-2 hidden justify-between font-mono text-[0.6875rem] text-foreground/80 sm:flex"
        >
          <span className="text-foreground/60">{year}</span>
          <StarCount stars={stars} />
        </div>
      </div>
      <h3 className="mt-2.5 text-xs font-medium text-balance sm:text-sm">
        {title()}
        <span className="sr-only"> ({m.projects_opens_new_tab()})</span>
      </h3>
      <p className="mt-0.5 hidden text-sm text-balance text-muted-foreground sm:block">
        {description()}
      </p>
      {/* On phones the picture is too small to carry the stars. */}
      <div aria-hidden className="mt-1 font-mono text-[0.6875rem] text-muted-foreground sm:hidden">
        <StarCount stars={stars} />
      </div>
      <span className="sr-only">
        {year}, {m.projects_stars({ count: stars })}
      </span>
    </a>
  )
}
