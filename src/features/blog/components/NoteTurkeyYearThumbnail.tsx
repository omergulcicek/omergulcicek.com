import { TurkishFlag } from "@/features/blog/components/TurkishFlag"
import { DRAWN_DIGITS } from "@/features/blog/constants/drawn-digits.constants"

/** The series on Türkiye today: the flag over the year the note looks at. */
export function NoteTurkeyYearThumbnail({ year }: { year: number }) {
  return (
    <g className="note-turkey-year-thumbnail">
      <g transform="translate(2.3 0.5) scale(1.25)">
        <TurkishFlag />
      </g>
      <g transform="translate(5.2 32)" className="year">
        {Array.from(String(year), (digit, index) => (
          <path
            key={index}
            d={DRAWN_DIGITS[Number(digit)]}
            transform={`translate(${index * 9.2} 0)`}
          />
        ))}
      </g>
    </g>
  )
}
