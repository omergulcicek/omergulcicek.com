import { useId } from "react"

const A = "M-3.6 5L0 -5L3.6 5M-2.2 1.8H2.2"
const M = "M-3.6 5V-5L0 1L3.6 -5V5"
const N = "M-3.4 5V-5L3.4 5V-5"
const T = "M-3.8 -5H3.8M0 -5V5"

/** Three Enigma rotors, set to Alan Turing's initials. The middle one goes on to N and back. */
export function NoteEnigmaThumbnail() {
  const id = useId()

  return (
    <g className="note-enigma-thumbnail">
      <clipPath id={`${id}-window`}>
        <rect x="15" y="12" width="14" height="20" rx="2" />
      </clipPath>
      {[0, 15.5, 31].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <rect y="1" width="13" height="42" rx="4" className="rotor" />
          <path d="M0 6H13V9.6H0ZM0 34.4H13V38H0Z" className="band" />
          <rect x="-0.5" y="12" width="14" height="20" rx="2" className="window" />
        </g>
      ))}
      <path d={A} transform="translate(6.5 22)" className="letter" />
      <g clipPath={`url(#${id}-window)`}>
        <g className="turning">
          <path d={M} transform="translate(22 22)" className="letter" />
          <path d={N} transform="translate(22 42)" className="letter" />
        </g>
      </g>
      <path d={T} transform="translate(37.5 22)" className="letter" />
    </g>
  )
}
