import type { ComponentProps } from "react"

/**
 * React's logo as strokes, from Wikimedia Commons (React-icon.svg), in its current color. Much lighter than the outlined
 * one in `components/shared/icons/react.tsx`, for the lists that inline many drawings.
 */
export function ReactMarkIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="-11.5 -10.23174 23 20.46348" fill="none" aria-hidden {...props}>
      <circle r="2.05" fill="#58c4dc" />
      <g stroke="#58c4dc">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  )
}
