/** March 2027, in UTC, so every time zone prints the same days. */
const YEAR = 2027
const MARCH = 2

export const PLANNER_MONTH = new Date(Date.UTC(YEAR, MARCH, 1))

/** The month starts on a Monday, so five full weeks hold it and the first days of April. */
export const PLANNER_DAYS = Array.from(
  { length: 35 },
  (_, index) => new Date(Date.UTC(YEAR, MARCH, index + 1))
)

/** Any week does: it only names the columns. */
export const PLANNER_WEEK = PLANNER_DAYS.slice(0, 7)
