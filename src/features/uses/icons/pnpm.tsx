import { useId } from "react"
import type { ComponentProps } from "react"

export function PnpmIcon(props: ComponentProps<"svg">) {
  const id = useId()

  return (
    <svg viewBox="76.58987244897958 44 164.00775510204068 164" aria-hidden {...props}>
      <defs>
        <path d="M237.6 95L187.6 95L187.6 45L237.6 45L237.6 95Z" id={`${id}-1`} />
        <path d="M182.59 95L132.59 95L132.59 45L182.59 45L182.59 95Z" id={`${id}-2`} />
        <path d="M127.59 95L77.59 95L77.59 45L127.59 45L127.59 95Z" id={`${id}-3`} />
        <path d="M237.6 150L187.6 150L187.6 100L237.6 100L237.6 150Z" id={`${id}-4`} />
        <path d="M182.59 150L132.59 150L132.59 100L182.59 100L182.59 150Z" id={`${id}-5`} />
        <path d="M182.59 205L132.59 205L132.59 155L182.59 155L182.59 205Z" id={`${id}-6`} />
        <path d="M237.6 205L187.6 205L187.6 155L237.6 155L237.6 205Z" id={`${id}-7`} />
        <path d="M127.59 205L77.59 205L77.59 155L127.59 155L127.59 205Z" id={`${id}-8`} />
      </defs>
      <g>
        <g>
          <use href={`#${id}-1`} fill="#f9ad00" />
        </g>
        <g>
          <use href={`#${id}-2`} fill="#f9ad00" />
        </g>
        <g>
          <use href={`#${id}-3`} fill="#f9ad00" />
        </g>
        <g>
          <use href={`#${id}-4`} fill="#f9ad00" />
        </g>
        <g>
          <use href={`#${id}-5`} fill="#ffffff" />
        </g>
        <g>
          <use href={`#${id}-6`} fill="#ffffff" />
        </g>
        <g>
          <use href={`#${id}-7`} fill="#ffffff" />
        </g>
        <g>
          <use href={`#${id}-8`} fill="#ffffff" />
        </g>
      </g>
    </svg>
  )
}
