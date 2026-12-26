import { PageHeader } from "@/components/shared/PageHeader"
import { ProjectList } from "@/features/projects/components/ProjectList"
import { ALL_PROJECTS } from "@/features/projects/constants/projects.constants"
import * as m from "@/paraglide/messages.js"

/** The content of the projects page. */
export function AllProjects() {
  return (
    <section aria-labelledby="projects-title" className="flex flex-col gap-7">
      <PageHeader
        id="projects-title"
        title={m.nav_projects()}
        description={m.projects_description()}
      />
      <ProjectList projects={ALL_PROJECTS} titleAs="h2" />
    </section>
  )
}
