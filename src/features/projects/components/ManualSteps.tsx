import type { ReactNode } from "react"

import {
  BOOKS,
  CABINET_BACK,
  CABINET_DOOR,
  CABINET_FRONT,
  DOOR_OFFSET,
  GRAY_BOOK
} from "@/features/projects/constants/manual-parts.constants"

const PANEL_WIDTH = 109
const PANELS = [
  { x: 26, level: 0, place: "translate(54.5 134) scale(0.84)", Drawing: Carton },
  { x: 145.5, level: 2, place: "translate(56 125) scale(0.76)", Drawing: Assembly },
  { x: 265, level: 9, place: "translate(59 143) scale(0.76)", Drawing: FinishedCabinet }
]

/** The three numbered steps: the carton arrives, the cabinet is built, and its lamp goes on. */
export function ManualSteps() {
  return PANELS.map(({ x, level, place, Drawing }, index) => (
    <g key={x} transform={`translate(${x} 88)`}>
      <Part level={level}>
        <rect width={PANEL_WIDTH} height="186" rx="8" strokeWidth="1.25" />
        <text className="manual-number" x="8" y="26">
          {index + 1}
        </text>
      </Part>
      <g transform={place}>
        <Drawing />
      </g>
    </g>
  ))
}

type PartProps = {
  /** When the part arrives. */
  level: number
  /** Where it comes from, along the axes of the drawing. */
  x?: number
  y?: number
  children: ReactNode
}

function Part({ level, x = 0, y = 0, children }: PartProps) {
  return (
    <g className="manual-part" style={{ "--level": level, "--x": `${x}px`, "--y": `${y}px` }}>
      {children}
    </g>
  )
}

/** The manual's heavy outer line: the same drawing twice, with thick strokes below. */
function Outlined({ children }: { children: ReactNode }) {
  return (
    <>
      <g strokeWidth="4">{children}</g>
      <g strokeWidth="1.8">{children}</g>
    </>
  )
}

/** The carton of the logo, face and all. */
function Carton() {
  return (
    <>
      <Part level={1} y={-46}>
        <g transform="translate(0 -4)">
          <Outlined>
            <path d="M-15.200-72.900L45-51.100L15.200-27.100L-45-48.900ZM-45-48.900L15.200-27.100V22.900L-45 1.100ZM15.200-27.100L45-51.100V-1.100L15.200 22.900Z" />
          </Outlined>
          <path
            d="M-27-63.400L33.200-41.600V-33.600M-33.200-58.400L27-36.600V-28.600"
            fill="none"
            strokeWidth="1.25"
          />
          <path
            d="M24.500-19.500V-12.500M35.500-28.400V-21.400M22.500-2.500Q31 .500 37.500-14.500"
            fill="none"
            strokeWidth="3.400"
          />
        </g>
      </Part>
      <Part level={2} y={-18}>
        <path
          className="manual-ink"
          d="M-3.500-116H3.500V-98H10L0-85L-10-98H-3.500Z"
          stroke="none"
        />
      </Part>
    </>
  )
}

/** The parts slide together, and the door waits with its dashed lines. */
function Assembly() {
  return (
    <>
      <Outlined>
        {[...CABINET_BACK, ...CABINET_FRONT].map(({ id, d, x, y, level }) => (
          <Part key={id} level={level} x={x} y={y}>
            <path d={d} />
          </Part>
        ))}
      </Outlined>
      <Part level={8} x={16} y={21}>
        <path
          d="M-45.900-49.600L-23.100-19.600M23.600-24.400L46.400 5.600"
          fill="none"
          strokeWidth="1.400"
          strokeDasharray="4.500 3.600"
        />
        <g transform={`translate(${DOOR_OFFSET.x} ${DOOR_OFFSET.y})`}>
          <Outlined>
            <path d={CABINET_DOOR} />
          </Outlined>
        </g>
        <path
          className="manual-ink"
          d="M6.100 12.400L-3.900-.800L-8.600 2.700L-7.700-12.500L7.200-9.200L2.500-5.700L12.500 7.600Z"
          stroke="var(--paper)"
        />
      </Part>
    </>
  )
}

/** The project runs, so the lamp is on. */
function FinishedCabinet() {
  return (
    <>
      <Part level={10} y={-14}>
        <Outlined>
          {CABINET_BACK.map(({ id, d }) => (
            <path key={id} d={d} />
          ))}
          <path d={BOOKS} />
          <path d={GRAY_BOOK} fill="#d4d4d2" />
          {CABINET_FRONT.map(({ id, d }) => (
            <path key={id} d={d} />
          ))}
          <path d={CABINET_DOOR} />
        </Outlined>
      </Part>
      <Part level={12} y={-22}>
        <Outlined>
          <path d="M-10.200-96V-99C-10.200-106 10.200-106 10.200-99V-96C10.200-89 -10.200-89-10.200-96Z" />
          <path d="M-1.600-97V-114H1.600V-97Z" />
          <path d="M-15.400-113.700L-8.800-131C-8.800-136.200 8.800-136.200 8.800-131L15.400-113.700C15.400-102.700-15.400-102.700-15.400-113.700Z" />
          <path d="M-8.800-131C-8.800-125.800 8.800-125.800 8.800-131" fill="none" />
        </Outlined>
      </Part>
      <Part level={14}>
        <path
          d="M-29-117L-44-120M-19.500-133L-29-143M19.500-133L29-143M29-117L44-120"
          strokeWidth="3.200"
        />
      </Part>
    </>
  )
}
