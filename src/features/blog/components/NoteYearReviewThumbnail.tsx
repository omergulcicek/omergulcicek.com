import { DRAWN_DIGITS } from "@/features/blog/constants/drawn-digits.constants"

const LEFT_PAGE = "M22 7C16 3 8 3 0.5 5V38C8 36 16 36.5 22 40.5Z"
const RIGHT_PAGE = "M22 7C28 3 36 3 43.5 5V38C36 36 28 36.5 22 40.5Z"

type YearProps = { year: number; x: number }

/** The last two digits of a number, centered on `x`. */
function Year({ year, x }: YearProps) {
  return (
    <g transform={`translate(${x - 7.7} 15.5)`} className="year">
      <path d={DRAWN_DIGITS[Math.floor(year / 10) % 10]} />
      <path d={DRAWN_DIGITS[year % 10]} transform="translate(9.4 0)" />
    </g>
  )
}

type NoteYearReviewThumbnailProps = {
  /** The year a review looks back on. Alone, it sits next to the checked list. */
  review?: number
  /** The year the goals are for. Alone, it sits next to the target. */
  goals?: number
  /** One year written across both pages, as 20 and 26. Takes the place of the other two. */
  year?: number
}

/**
 * An open notebook for the yearly series. A review pairs a checked list with its year, goals pair
 * their year with a target, and a post with both shows the two years. One year can also fill both
 * pages. The page with the year is the one that turns; with two it is the one on the right.
 */
export function NoteYearReviewThumbnail({ review, goals, year }: NoteYearReviewThumbnailProps) {
  const showsList = review !== undefined && goals === undefined
  const showsTarget = review === undefined && year === undefined
  const century = year === undefined ? undefined : Math.floor(year / 100)
  const leftYear = century ?? review ?? goals
  const rightYear = year ?? goals ?? review

  return (
    <g className="note-year-review-thumbnail">
      <path d={LEFT_PAGE} className="under-past" />
      <path d={RIGHT_PAGE} className="under-next" />
      <g className={showsTarget ? "note-part past leaf" : "past"} style={{ "--level": 0 }}>
        <path d={LEFT_PAGE} className="page" />
        {showsList ? (
          <path
            d="M4.5 13.5L6.5 15.5L10 11.7M4.5 21.5L6.5 23.5L10 19.7M4.5 29.5L6.5 31.5L10 27.7M13.5 13.6H18M13.5 21.6H18M13.5 29.6H18"
            className="list"
          />
        ) : (
          leftYear !== undefined && <Year year={leftYear} x={11.2} />
        )}
      </g>
      <g className={showsTarget ? "next" : "note-part next leaf"} style={{ "--level": 0 }}>
        <path d={RIGHT_PAGE} className="page" />
        {showsTarget ? (
          <>
            <circle cx="33" cy="20.8" r="8.4" className="ring" />
            <circle cx="33" cy="20.8" r="5.4" className="page" />
            <circle cx="33" cy="20.8" r="2.5" className="ring" />
          </>
        ) : (
          rightYear !== undefined && <Year year={rightYear} x={32.8} />
        )}
      </g>
    </g>
  )
}
