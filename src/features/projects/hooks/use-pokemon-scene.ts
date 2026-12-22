import { useEffect, useRef } from "react"

import { drawPokemonFrame } from "@/features/projects/helpers/pokemon-scene"
import {
  POKEMON_SCENE,
  pokemonFrameAt,
  pokemonRewindAt
} from "@/features/projects/helpers/pokemon-timeline"

/** Shorter than the pause `useCoverReplay` leaves before the scene starts over. */
const REWIND_SECONDS = 0.8

/**
 * Plays the Pokémon cover. The scene is a function of time, so every frame is drawn straight from the
 * clock, without rendering React.
 *
 * @param playing Turning it on plays the scene once and stays on the last frame; turning it off fades back to the first.
 */
export function usePokemonScene(playing: boolean) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const playedRef = useRef(false)

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let request = 0

    const run = (seconds: number, draw: (time: number) => void) => {
      const started = performance.now()
      const step = (now: number) => {
        const time = Math.min(Math.max(0, now - started) / 1000, seconds)
        draw(time)
        if (time < seconds) request = requestAnimationFrame(step)
      }
      request = requestAnimationFrame(step)
    }

    const start = () => {
      cancelAnimationFrame(request)
      if (reducedMotion.matches) {
        drawPokemonFrame(scene, pokemonFrameAt(POKEMON_SCENE.end))
      } else if (playing) {
        playedRef.current = true
        run(POKEMON_SCENE.end, (time) => drawPokemonFrame(scene, pokemonFrameAt(time)))
      } else if (playedRef.current) {
        run(REWIND_SECONDS, (time) =>
          drawPokemonFrame(scene, pokemonRewindAt(time / REWIND_SECONDS))
        )
      } else {
        drawPokemonFrame(scene, pokemonFrameAt(0))
      }
    }

    reducedMotion.addEventListener("change", start)
    start()

    return () => {
      cancelAnimationFrame(request)
      reducedMotion.removeEventListener("change", start)
    }
  }, [playing])

  return sceneRef
}
