import { ArastaCover } from "@/features/projects/components/ArastaCover"
import { CalendarCover } from "@/features/projects/components/CalendarCover"
import { GitscoutCover } from "@/features/projects/components/GitscoutCover"
import { PokemonCover } from "@/features/projects/components/PokemonCover"
import { ReadmeManualCover } from "@/features/projects/components/ReadmeManualCover"
import { ViraStackCover } from "@/features/projects/components/ViraStackCover"
import { SCENE } from "@/features/projects/helpers/gitscout-timeline"
import { POKEMON_SCENE } from "@/features/projects/helpers/pokemon-timeline"
import type { Project } from "@/features/projects/types/project.types"
import * as m from "@/paraglide/messages.js"

/**
 * Projects that are not public yet. Each one stays off the whole site, its search and llms.txt
 * until its switch is `true`; its card then links to its `href` below, so check that first.
 */
const SHOW_POKEMON = false as boolean
const SHOW_ARASTA = false as boolean
const SHOW_README_MANUAL = false as boolean

/** The projects on the home page. The first one gets the full width, as every third one does. */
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

/** The projects page: the featured ones, then the newer ones. */
export const ALL_PROJECTS: readonly Project[] = [
  ...FEATURED_PROJECTS,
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
