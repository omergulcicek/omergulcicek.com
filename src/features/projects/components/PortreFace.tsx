import { useId } from "react"

import { CALM, MOUTH_FITS, REST_MOUTHS } from "@/features/projects/constants/portre-faces.constants"
import { facePaths } from "@/features/projects/helpers/portre-face"
import type { PortrePerson } from "@/features/projects/types/portre.types"

const INK = "#211a27"
/** The left and the right eye. */
const EYES = [166, 234] as const
/** The drawings are 360 wide, with their corner at 20, 14. */
const DRAWING = 360

/** The moving part of a portrait. `usePortreScene` writes every frame into the elements with `data-part`. */
export function PortreFace({ x, y, size, iris, lip, beard, mouth, lashes, room }: PortrePerson) {
  const id = useId()
  const paths = facePaths({ ...CALM, ...REST_MOUTHS[mouth] }, room)

  return (
    <g
      data-part="face"
      transform={`translate(${x} ${y}) scale(${size / DRAWING}) translate(-20 -14)`}
      fill="none"
      stroke={INK}
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform={MOUTH_FITS[beard]}>
        <clipPath id={`${id}-mouth`}>
          <path data-part="mouth" d={paths.mouth} />
        </clipPath>
        <path data-part="mouth" d={paths.mouth} fill="#8c2f3b" stroke="none" />
        {beard !== "circle" && (
          <path
            data-part="lip"
            d={paths.lip}
            stroke={lip}
            strokeWidth="5"
            strokeOpacity={paths.lipOpacity}
          />
        )}
        <ellipse
          data-part="tongue"
          clipPath={`url(#${id}-mouth)`}
          {...paths.tongue}
          fill="#f58a8f"
          stroke="none"
        />
        <path data-part="teeth" d={paths.teeth} fill="#fff" stroke="none" />
        <path data-part="mouth" d={paths.mouth} />
      </g>
      {EYES.map((eye, index) => {
        const { shape, line, lashes: lift } = paths.eyes[index] ?? paths.eyes[0]
        return (
          <g key={eye} data-part="eye" transform={`translate(${eye} 197)`}>
            <clipPath id={`${id}-${eye}`}>
              <path data-part="shape" d={shape} />
            </clipPath>
            <path data-part="shape" d={shape} fill="#fff" stroke="none" />
            <g clipPath={`url(#${id}-${eye})`} stroke="none">
              <g data-part="iris">
                <circle r="14" fill={iris} />
                <circle r="8.5" fill={INK} />
                <circle cx="4" cy="-5" r="4" fill="#fff" />
              </g>
            </g>
            <path data-part="shape" d={shape} strokeWidth={line} />
            {lashes && (
              // Mirrored on the left eye, so the lashes always point away from the nose.
              <g transform={index === 0 ? "scale(-1 1)" : undefined}>
                <path
                  data-part="lashes"
                  d="M15 -10L25 -16M17 -2L28 -4"
                  transform={lift}
                  strokeWidth="5"
                />
              </g>
            )}
          </g>
        )
      })}
      <path data-part="brows" d={paths.brows} />
    </g>
  )
}
