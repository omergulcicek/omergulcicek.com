import { lidTransform } from "@/features/projects/helpers/pokemon-scene"
import { pokemonFrameAt } from "@/features/projects/helpers/pokemon-timeline"

/** Two halves with a hinge on the right. */
export function PokeBall() {
  return (
    <svg className="pokemon-ball" viewBox="-35 -35 70 70">
      <path d="M-32 0A32 9 0 0 1 32 0Z" fill="#3a3431" stroke="none" />
      <path d="M-32 0A32 32 0 0 0 32 0Z" fill="#f4f1ea" />
      <path d="M-22 17A28 28 0 0 0 26 12A29 29 0 0 1 -22 17Z" fill="#cbc4b6" stroke="none" />
      <g data-part="lid" transform={lidTransform(pokemonFrameAt(0).ball)}>
        <path d="M-32 0A32 32 0 0 1 32 0Z" fill="#e5383b" />
        <path d="M-22-10A24 24 0 0 1 -9-22" fill="none" stroke="#ff9d97" strokeWidth="5" />
        <circle r="9" fill="#f4f1ea" />
      </g>
    </svg>
  )
}
