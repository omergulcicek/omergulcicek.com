import { PageHeader } from "@/components/shared/PageHeader"
import { BadgeCover } from "@/features/experiences/components/BadgeCover"
import { CvPreview } from "@/features/experiences/components/CvPreview"
import { ExperienceList } from "@/features/experiences/components/ExperienceList"
import * as m from "@/paraglide/messages.js"

/** The content of the experiences page. */
export function AllExperiences() {
  return (
    <section aria-labelledby="experiences-title" className="flex flex-col gap-12">
      <div className="relative">
        <PageHeader
          id="experiences-title"
          title={m.experiences_title()}
          description={m.experiences_description()}
        />
        {/* In the corner, so it shares the title's line and the description keeps its width. */}
        <CvPreview className="absolute top-0 right-0" />
      </div>
      <BadgeCover />
      <ExperienceList />
    </section>
  )
}
