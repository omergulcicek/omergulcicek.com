import { Es6Cover } from "@/features/projects/components/Es6Cover"
import { GulpCover } from "@/features/projects/components/GulpCover"
import { ReactDocsCover } from "@/features/projects/components/ReactDocsCover"
import { ReactRouterCover } from "@/features/projects/components/ReactRouterCover"
import { TurkceDokumanCover } from "@/features/projects/components/TurkceDokumanCover"
import { TurkuazCover } from "@/features/projects/components/TurkuazCover"
import type { ArchivedProject } from "@/features/projects/types/archived-project.types"
import * as m from "@/paraglide/messages.js"

/** Archived GitHub repositories, by star count. The counts are from 22 December 2026. */
export const ARCHIVED_PROJECTS: readonly ArchivedProject[] = [
  {
    id: "react",
    title: () => m.project_react_title(),
    description: () => m.project_react_description(),
    href: "https://github.com/omergulcicek/react",
    cover: ReactDocsCover,
    year: 2017,
    stars: 535
  },
  {
    id: "turkuaz",
    title: () => "Turkuaz CSS",
    description: () => m.project_turkuaz_description(),
    href: "https://github.com/omergulcicek/turkuaz",
    cover: TurkuazCover,
    year: 2016,
    stars: 107
  },
  {
    id: "turkce-dokuman",
    title: () => "Türkçe Doküman",
    description: () => m.project_turkce_dokuman_description(),
    href: "https://github.com/omergulcicek/turkcedokuman.com",
    cover: TurkceDokumanCover,
    year: 2018,
    stars: 96
  },
  {
    id: "react-router",
    title: () => m.project_react_router_title(),
    description: () => m.project_react_router_description(),
    href: "https://github.com/omergulcicek/react-router",
    cover: ReactRouterCover,
    year: 2018,
    stars: 93
  },
  {
    id: "es6",
    title: () => m.project_es6_title(),
    description: () => m.project_es6_description(),
    href: "https://github.com/omergulcicek/es6",
    cover: Es6Cover,
    year: 2018,
    stars: 38
  },
  {
    id: "gulp",
    title: () => m.project_gulp_title(),
    description: () => m.project_gulp_description(),
    href: "https://github.com/omergulcicek/gulp",
    cover: GulpCover,
    year: 2018,
    stars: 33
  }
]
