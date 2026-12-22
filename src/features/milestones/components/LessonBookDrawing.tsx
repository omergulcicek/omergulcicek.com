import { ViraStackIcon } from "@/components/shared/icons/virastack"

/** An open lesson book: a page leaves the right side and lands on the ViraStack mark at the left. */
export function LessonBookDrawing() {
  return (
    <svg viewBox="0 0 200 140" fill="none" className="size-full">
      <path d="M16 34h168v88q0 5-5 5H21q-5 0-5-5z" fill="#0b6b62" />
      <MarkPage />
      <TextPage />
      {/* The two faces of the turning page: the first folds up at the spine, then the other opens. */}
      <g className="milestone-page-front">
        <TextPage />
      </g>
      <g className="milestone-page-back">
        <MarkPage />
      </g>
    </svg>
  )
}

function MarkPage() {
  return (
    <>
      <path d="M100 34q-34-16-76-7v88q42-9 76 7z" fill="#f1ede2" />
      <ViraStackIcon x="38" y="44" width="46" height="46" />
    </>
  )
}

function TextPage() {
  return (
    <>
      <path d="M100 34q34-16 76-7v88q-42-9-76 7z" fill="#e4dfd1" />
      <path
        d="M116 52q22-8 44-6M116 69q22-8 44-6M116 86q14-5 27-6"
        stroke="#b8b1a0"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </>
  )
}
