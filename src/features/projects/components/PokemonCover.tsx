import bulbasaur from "@/assets/pokemon-bulbasaur.webp"
import squirtle from "@/assets/pokemon-squirtle.webp"

import { PokeBall } from "@/features/projects/components/PokeBall"
import { PokemonBoard } from "@/features/projects/components/PokemonBoard"
import {
  burstTransform,
  poseTransform,
  shadowStyle
} from "@/features/projects/helpers/pokemon-scene"
import { pokemonFrameAt } from "@/features/projects/helpers/pokemon-timeline"
import { usePokemonScene } from "@/features/projects/hooks/use-pokemon-scene"
import type { ProjectCoverProps } from "@/features/projects/types/project.types"

const FIRST_FRAME = pokemonFrameAt(0)

/** Bulbasaur comes out of its ball, beats Squirtle with razor leaves and takes its tile on the map. */
export function PokemonCover({ playing }: ProjectCoverProps) {
  const sceneRef = usePokemonScene(playing)

  return (
    <div className="project-cover">
      <div ref={sceneRef} className="project-cover-art pokemon-cover">
        <div data-part="world" className="pokemon-world">
          <PokemonBoard />
          <div data-part="stage" className="pokemon-stage">
            {(["squirtle", "ball", "bulbasaur"] as const).map((name) => (
              <span
                key={name}
                data-part={`${name}-shadow`}
                className="pokemon-shadow"
                style={shadowStyle(FIRST_FRAME[name])}
              />
            ))}
            <svg
              data-part="burst"
              className="pokemon-burst"
              viewBox="-10 -10 20 20"
              style={{ transform: burstTransform(FIRST_FRAME) }}
            >
              <path d="M9.6-1.5L5.6 1.2L8.3 6L3.3 5L1.2 9.8L-1.7 5.5L-6.5 7.3L-5.3 2.3L-9.8-.6L-5.2-2.5L-6.4-7.5L-1.9-5L1.2-9.7L2.9-5L7.8-6.4L5.7-2.3Z" />
            </svg>
            <div data-part="squirtle" style={{ transform: poseTransform(FIRST_FRAME.squirtle) }}>
              <img
                src={squirtle}
                alt=""
                width={319}
                height={330}
                loading="lazy"
                className="pokemon-squirtle"
              />
            </div>
            <div data-part="ball" style={{ transform: poseTransform(FIRST_FRAME.ball) }}>
              <PokeBall />
            </div>
            <div data-part="bulbasaur" style={{ transform: poseTransform(FIRST_FRAME.bulbasaur) }}>
              <img
                src={bulbasaur}
                alt=""
                width={332}
                height={310}
                loading="lazy"
                className="pokemon-bulbasaur"
              />
            </div>
            {FIRST_FRAME.leaves.map((leaf, index) => (
              <svg
                key={index}
                data-part={`leaf-${index}`}
                className="pokemon-leaf"
                viewBox="-6 -3.5 12 7"
                style={{ transform: poseTransform(leaf) }}
              >
                <path d="M-5.5 .6C-3-3.2 2.5-3.6 5.5-1C3.5 2.8-2 3.8-5.5 .6Z" />
                <path d="M-5.5 .6Q-1 .6 3-.6" />
              </svg>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
