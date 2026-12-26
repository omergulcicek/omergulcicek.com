import { BellPlusIcon, CheckIcon } from "lucide-react"

import { CalendarPlanner } from "@/features/projects/components/CalendarPlanner"
import * as m from "@/paraglide/messages.js"

/** Hovering the card presses "subscribe": the special days land on the page. */
export function CalendarCover() {
  return (
    <div className="project-cover">
      <div className="project-cover-art calendar-cover">
        <CalendarPlanner />
        <div className="calendar-subscribe">
          <span className="calendar-subscribe-before">
            <BellPlusIcon className="size-[1.2em]" />
            {m.project_calendar_subscribe()}
          </span>
          <span className="calendar-subscribe-after">
            <CheckIcon className="size-[1.2em]" strokeWidth={3} />
            {m.project_calendar_subscribed()}
          </span>
        </div>
      </div>
    </div>
  )
}
