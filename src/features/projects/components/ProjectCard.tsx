import { ArrowUpRightIcon } from "lucide-react"
import { cn } from "cn"

import { useCoverReplay } from "@/hooks/use-cover-replay"

import type { Project } from "@/features/projects/types/project.types"
import * as m from "@/paraglide/messages.js"

type ProjectCardProps = {
  project: Project
  /** The cover's animation has started: it plays once and stays at its last frame. */
  played: boolean
  /** Plays the cover now, before its turn. */
  onPlay: () => void
  featured?: boolean
  titleAs?: "h2" | "h3"
}

export function ProjectCard({
  project,
  played,
  onPlay,
  featured = false,
  titleAs: Title = "h3"
}: ProjectCardProps) {
  const { title, description, href, cover: Cover, duration } = project
  const { playing, resting, onPointerEnter } = useCoverReplay({ played, duration, onPlay })

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      data-playing={playing}
      data-resting={resting}
      onPointerEnter={onPointerEnter}
      className="project-card group block rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <div
        aria-hidden
        className={cn(
          "relative overflow-hidden rounded-xl after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:ring-1 after:ring-foreground/10 after:ring-inset",
          featured ? "aspect-4/3 sm:aspect-video" : "aspect-4/3"
        )}
      >
        <Cover playing={playing} />
      </div>
      <Title className="mt-3.5 flex items-center gap-1 font-medium text-balance">
        {title()}
        <ArrowUpRightIcon
          aria-hidden
          className="size-4 text-muted-foreground transition-[translate,color] duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none"
        />
        <span className="sr-only">({m.projects_opens_new_tab()})</span>
      </Title>
      <p className="mt-0.5 text-sm text-balance text-muted-foreground">{description()}</p>
    </a>
  )
}
