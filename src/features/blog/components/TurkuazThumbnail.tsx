import { TurkuazIcon } from "@/components/shared/icons/turkuaz"

/** Turkuaz CSS's own mark: it bends a little, like a stem. */
export function TurkuazThumbnail() {
  return (
    <g className="turkuaz-thumbnail">
      <g className="stem">
        <TurkuazIcon x="7.2" y="0" width="29.6" height="44" />
      </g>
    </g>
  )
}
