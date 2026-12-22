import { HOME_SECTIONS } from "@/constants/site-nav.constants"

import { SectionHeader } from "@/components/shared/SectionHeader"
import { ProjectList } from "@/features/projects/components/ProjectList"
import * as m from "@/paraglide/messages.js"

export function FeaturedProjects() {
  return (
    <section id={HOME_SECTIONS.projects} aria-labelledby="projects-title">
      <SectionHeader
        id="projects-title"
        title={m.projects_title()}
        link={{ to: "/{-$lang}/projects", label: m.projects_all() }}
      />
      <ProjectList />
    </section>
  )
}
