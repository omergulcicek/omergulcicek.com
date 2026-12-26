import {
  borderPath,
  GROUND,
  ROW_DEPTH,
  TILE_POINTS,
  wonPath
} from "@/features/projects/helpers/pokemon-scene"
import { pokemonFrameAt, TILE_WIDTH } from "@/features/projects/helpers/pokemon-timeline"

const FIRST_FRAME = pokemonFrameAt(0)

/** The rows from the back to the front; every other one is shifted by half a tile. */
const TILES = [-2, -1, 0, 1, 2].flatMap((row) =>
  (row % 2 === 0 ? [-2, -1, 0, 1, 2] : [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]).map((column) => ({
    id: `${row}/${column}`,
    x: column * TILE_WIDTH,
    y: row * ROW_DEPTH,
    /** Bulbasaur's land is on the right. The middle tile starts as Squirtle's. */
    land: column > 0 ? "pokemon-forest" : "pokemon-lake",
    isMiddle: row === 0 && column === 0
  }))
)

/** A corner of the game's map: two lands of hexagons and the border between them. */
export function PokemonBoard() {
  return (
    <svg className="pokemon-board" viewBox={`-40 ${-GROUND} 80 40`}>
      {TILES.map(({ id, x, y, land, isMiddle }) => (
        <g key={id} className={land} transform={`translate(${x} ${y})`}>
          <polygon className="pokemon-tile" points={TILE_POINTS} />
          {isMiddle && (
            <path data-part="won" className="pokemon-won pokemon-tile" d={wonPath(FIRST_FRAME)} />
          )}
        </g>
      ))}
      <path data-part="border" className="pokemon-border" d={borderPath(FIRST_FRAME)} />
    </svg>
  )
}
