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

/** The projects on the home page. */
export const FEATURED_PROJECTS: readonly Project[] = [
  {
    id: "gitscout",
    title: () => "Gitscout",
    description: () => m.project_gitscout_description(),
    href: "https://gitscout.io",
    cover: GitscoutCover,
    duration: SCENE.end * 1000,
    isWide: true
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
 * Projects that are not public yet: only `pnpm dev` shows them, in black and white, and every build
 * leaves them out of the pages, the search and llms.txt. To publish one, move it into `ALL_PROJECTS`
 * without `isLocal`; its card links to its `href`, so check that first.
 */
const LOCAL_PROJECTS: readonly Project[] = import.meta.env.DEV
  ? [
      {
        id: "arasta",
        title: () => "Arasta",
        description: () => m.project_arasta_description(),
        href: "https://github.com/omergulcicek/arasta",
        cover: ArastaCover,
        duration: 2300,
        isLocal: true
      },
      {
        id: "pokemon",
        title: () => "Pokémon",
        description: () => m.project_pokemon_description(),
        href: "https://github.com/omergulcicek/pokemon",
        cover: PokemonCover,
        duration: POKEMON_SCENE.end * 1000,
        isLocal: true
      },
      {
        id: "readme-manual",
        title: () => "Readme Manual",
        description: () => m.project_readme_manual_description(),
        href: "https://github.com/omergulcicek/readme-manual",
        cover: ReadmeManualCover,
        duration: 2000,
        isLocal: true
      }
    ]
  : []

/** The projects page: the public projects, then the local ones on their own rows. */
export const ALL_PROJECTS: readonly Project[] = [
  ...FEATURED_PROJECTS,
  {
    id: "portre",
    title: () => "Portre",
    description: () => m.project_portre_description(),
    href: "https://portre.io",
    cover: PortreCover,
    duration: PORTRE_SCENE.end * 1000,
    isWide: true
  },
  ...LOCAL_PROJECTS
]
