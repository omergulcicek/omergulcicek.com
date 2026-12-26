import { SectionHeader } from "@/components/shared/SectionHeader"
import { ArchivedProjectCard } from "@/features/projects/components/ArchivedProjectCard"
import { ARCHIVED_PROJECTS } from "@/features/projects/constants/archived-projects.constants"
import * as m from "@/paraglide/messages.js"

export function ArchivedProjects() {
  return (
    <section aria-labelledby="archived-projects-title">
      <SectionHeader id="archived-projects-title" title={m.projects_archive_title()} />
      <ul className="mt-5 grid grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-5">
        {ARCHIVED_PROJECTS.map((project) => (
          <li key={project.id}>
            <ArchivedProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  )
}
