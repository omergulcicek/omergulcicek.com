import { ArastaCover } from "@/features/projects/components/ArastaCover"
import { CalendarCover } from "@/features/projects/components/CalendarCover"
import { GitscoutCover } from "@/features/projects/components/GitscoutCover"
import { PokemonCover } from "@/features/projects/components/PokemonCover"
import { PortreCover } from "@/features/projects/components/PortreCover"
import { ReadmeManualCover } from "@/features/projects/components/ReadmeManualCover"
import { ViraStackCover } from "@/features/projects/components/ViraStackCover"
import { SCENE } from "@/features/projects/helpers/gitscout-timeline"
import { POKEMON_SCENE } from "@/features/projects/helpers/pokemon-timeline"
import { PORTRE_SCENE } from "@/features/projects/helpers/portre-timeline"
import type { Project } from "@/features/projects/types/project.types"
import * as m from "@/paraglide/messages.js"

/**
 * Projects that are not public yet: only `pnpm dev` shows them, and every build leaves them out of
 * the pages, the search and llms.txt. Set one to `true` to publish it; its card links to its `href`
 * below, so check that first.
 */
const SHOW_ARASTA = import.meta.env.DEV
const SHOW_PORTRE = import.meta.env.DEV
const SHOW_POKEMON = import.meta.env.DEV
const SHOW_README_MANUAL = import.meta.env.DEV

/** The projects on the home page. The first one gets the full width. */
export const FEATURED_PROJECTS: readonly Project[] = [
  {
    id: "gitscout",
    title: () => "Gitscout",
    description: () => m.project_gitscout_description(),
    href: "https://gitscout.io",
    cover: GitscoutCover,
    duration: SCENE.end * 1000
  },
  {
    id: "virastack",
    title: () => "ViraStack",
    description: () => m.project_virastack_description(),
    href: "https://virastack.com",
    cover: ViraStackCover,
    duration: 800
  },
  {
    id: "calendar",
    title: () => m.project_calendar_title(),
    description: () => m.project_calendar_description(),
    href: "https://takvim.omergulcicek.com",
    cover: CalendarCover,
    duration: 1200
  }
]

/**
 * The projects page: the featured ones, then the newer ones. Each pair shares a row: Arasta and Portre,
 * then Pokémon and Readme Manual.
 */
export const ALL_PROJECTS: readonly Project[] = [
  ...FEATURED_PROJECTS,
  ...(SHOW_ARASTA
    ? [
        {
          id: "arasta",
          title: () => "Arasta",
          description: () => m.project_arasta_description(),
          href: "https://github.com/omergulcicek/arasta",
          cover: ArastaCover,
          duration: 2300
        }
      ]
    : []),
  ...(SHOW_PORTRE
    ? [
        {
          id: "portre",
          title: () => "Portre",
          description: () => m.project_portre_description(),
          href: "https://github.com/omergulcicek/portre",
          cover: PortreCover,
          duration: PORTRE_SCENE.end * 1000
        }
      ]
    : []),
  ...(SHOW_POKEMON
    ? [
        {
          id: "pokemon",
          title: () => "Pokémon",
          description: () => m.project_pokemon_description(),
          href: "https://github.com/omergulcicek/pokemon",
          cover: PokemonCover,
          duration: POKEMON_SCENE.end * 1000
        }
      ]
    : []),
  ...(SHOW_README_MANUAL
    ? [
        {
          id: "readme-manual",
          title: () => "Readme Manual",
          description: () => m.project_readme_manual_description(),
          href: "https://github.com/omergulcicek/readme-manual",
          cover: ReadmeManualCover,
          duration: 2000
        }
      ]
    : [])
]
