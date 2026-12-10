import { ProjectCard } from "@/features/projects/components/ProjectCard"
import { getProjectSections } from "@/features/projects/helpers/get-project-sections"
import { useProjectStats } from "@/features/projects/hooks/use-project-stats"

export function ProjectGroups() {
  const { data: stats } = useProjectStats()

  return (
    <div className="flex flex-col gap-12">
      {getProjectSections().map(({ id, title, logo, projects }) => (
        <section key={id} aria-labelledby={id} className="flex flex-col gap-6">
          <h2 id={id} className="flex items-center gap-2.5 text-xl font-semibold text-foreground">
            {logo ? (
              <img
                src={logo}
                alt=""
                width={24}
                height={24}
                loading="lazy"
                decoding="async"
                className="size-6 rounded-md border border-border object-cover"
              />
            ) : null}
            {title}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} stats={stats[project.id]} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
