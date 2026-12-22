import { CALENDAR_STICKERS } from "@/features/projects/components/CalendarStickers"
import {
  PLANNER_DAYS,
  PLANNER_MONTH,
  PLANNER_WEEK
} from "@/features/projects/constants/calendar.constants"
import { getLocale } from "@/paraglide/runtime.js"

const RINGS = Array.from({ length: 11 }, (_, index) => index)

/** A ring-bound month. The subscription puts a sticker on each of its special days. */
export function CalendarPlanner() {
  const locale = getLocale()
  const print = (date: Date, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(date)

  return (
    <div className="calendar-planner">
      <span className="calendar-planner-under" />
      <span className="calendar-planner-under" />
      <div className="calendar-planner-page">
        <div className="calendar-planner-title">
          <span>{print(PLANNER_MONTH, { month: "long" })}</span>{" "}
          <span className="calendar-planner-year">{print(PLANNER_MONTH, { year: "numeric" })}</span>
        </div>
        <div className="calendar-planner-grid">
          {PLANNER_WEEK.map((date) => (
            <span key={date.getTime()} className="calendar-planner-weekday">
              {print(date, { weekday: "short" })}
            </span>
          ))}
          {PLANNER_DAYS.map((date) => (
            <PlannerDay key={date.getTime()} date={date} />
          ))}
        </div>
      </div>
      <div className="calendar-planner-rings">
        {RINGS.map((ring) => (
          <span key={ring} className="calendar-ring" />
        ))}
      </div>
    </div>
  )
}

function PlannerDay({ date }: { date: Date }) {
  const day = date.getUTCDate()
  const isNextMonth = date.getUTCMonth() !== PLANNER_MONTH.getUTCMonth()
  const level = isNextMonth ? -1 : CALENDAR_STICKERS.findIndex((sticker) => sticker.day === day)
  const sticker = CALENDAR_STICKERS[level]

  if (!sticker) {
    return (
      <span className="calendar-planner-day" data-next-month={isNextMonth}>
        {day}
      </span>
    )
  }

  return (
    <span className="calendar-planner-day" style={{ "--level": level }}>
      <span className="calendar-planner-number">{day}</span>
      <span className="calendar-sticker" style={{ "--tilt": `${sticker.tilt}deg` }}>
        <svg
          viewBox="0 0 24 24"
          className="calendar-sticker-tile"
          style={{
            backgroundImage: `linear-gradient(160deg, ${sticker.colors[0]}, ${sticker.colors[1]})`
          }}
        >
          {sticker.drawing}
        </svg>
        <span className="calendar-sticker-day">{day}</span>
      </span>
    </span>
  )
}
