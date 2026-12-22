import { PageHeader } from "@/components/shared/PageHeader"
import { MilestoneList } from "@/features/milestones/components/MilestoneList"
import * as m from "@/paraglide/messages.js"

/** The content of the journey page. */
export function AllMilestones() {
  return (
    <section aria-labelledby="journey-title" className="flex flex-col gap-7">
      <PageHeader
        id="journey-title"
        title={m.journey_title()}
        description={m.journey_description()}
      />
      <MilestoneList />
    </section>
  )
}
