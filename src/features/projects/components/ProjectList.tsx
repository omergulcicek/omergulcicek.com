import { cn } from "cn"

import { ProjectCard } from "@/features/projects/components/ProjectCard"
import { FEATURED_PROJECTS } from "@/features/projects/constants/projects.constants"
import { useCoverSequence } from "@/features/projects/hooks/use-cover-sequence"
import type { Project } from "@/features/projects/types/project.types"

type ProjectListProps = {
  /** Must be a constant: a new list starts the sequence over. */
  projects?: readonly Project[]
  /** The heading level of the project titles: one below the title above the list. */
  titleAs?: "h2" | "h3"
}

export function ProjectList({ projects = FEATURED_PROJECTS, titleAs = "h3" }: ProjectListProps) {
  const { listRef, played, play } = useCoverSequence(projects)

  return (
    <ul ref={listRef} className="mt-5 grid gap-x-5 gap-y-10 sm:grid-cols-2">
      {projects.map((project, index) => {
        // One card takes the full width, then two share a row. A last one that would stand alone is wide too.
        const isWide = index % 3 === 0 || (index === projects.length - 1 && index % 3 === 1)
        return (
          <li key={project.id} className={cn(isWide && "sm:col-span-2")}>
            <ProjectCard
              project={project}
              featured={isWide}
              played={played.has(index)}
              onPlay={() => play(index)}
              titleAs={titleAs}
            />
          </li>
        )
      })}
    </ul>
  )
}
