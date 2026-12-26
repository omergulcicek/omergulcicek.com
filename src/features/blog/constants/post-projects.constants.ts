import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

/** What a post writes as `project` in its frontmatter. */
export const POST_PROJECT_IDS = [
  "academy",
  "address",
  "ai",
  "calendar",
  "gitscout",
  "mask",
  "password",
  "portre",
  "reading-time",
  "start",
  "turkuaz",
  "virastack"
] as const

export type PostProjectId = (typeof POST_PROJECT_IDS)[number]

type Message = (inputs: Record<string, never>, options: { locale: Locale }) => string

type PostProject = {
  name: Message
  description: Message
  site?: Record<Locale, string>
  github: string
}

const VIRASTACK_FORM = "https://github.com/virastack/form"

const virastackPage = (path: string) => ({
  tr: `https://virastack.com/tr${path}`,
  en: `https://virastack.com${path}`
})

/** The projects the posts introduce, with the places the card at their end leads to. */
export const POST_PROJECTS: Record<PostProjectId, PostProject> = {
  academy: {
    name: () => "ViraStack Academy",
    description: m.post_project_academy,
    site: virastackPage("/academy"),
    github: "https://github.com/virastack/academy"
  },
  address: {
    name: () => "ViraStack Address",
    description: m.post_project_address,
    site: virastackPage("/address"),
    github: VIRASTACK_FORM
  },
  ai: {
    name: () => "ViraStack AI",
    description: m.post_project_ai,
    site: virastackPage("/ai"),
    github: "https://github.com/virastack/ai"
  },
  calendar: {
    name: m.project_calendar_title,
    description: m.project_calendar_description,
    site: { tr: "https://takvim.omergulcicek.com", en: "https://takvim.omergulcicek.com" },
    github: "https://github.com/omergulcicek/takvim"
  },
  gitscout: {
    name: () => "Gitscout",
    description: m.project_gitscout_description,
    site: { tr: "https://gitscout.io/tr", en: "https://gitscout.io" },
    github: "https://github.com/omergulcicek/gitscout"
  },
  mask: {
    name: () => "ViraStack Mask",
    description: m.post_project_mask,
    site: virastackPage("/mask"),
    github: VIRASTACK_FORM
  },
  password: {
    name: () => "ViraStack Password",
    description: m.post_project_password,
    site: virastackPage("/password"),
    github: VIRASTACK_FORM
  },
  portre: {
    name: () => "Portre",
    description: m.project_portre_description,
    site: { tr: "https://portre.io/tr", en: "https://portre.io" },
    github: "https://github.com/omergulcicek/portre"
  },
  "reading-time": {
    name: () => "Reading Time",
    description: m.post_project_reading_time,
    github: "https://github.com/omergulcicek/reading-time"
  },
  start: {
    name: () => "ViraStack Start",
    description: m.post_project_start,
    site: virastackPage("/start"),
    github: "https://github.com/virastack/start"
  },
  turkuaz: {
    name: () => "Turkuaz CSS",
    description: m.project_turkuaz_description,
    site: { tr: "https://turkuazcss.com", en: "https://turkuazcss.com" },
    github: "https://github.com/omergulcicek/turkuaz"
  },
  virastack: {
    name: () => "ViraStack",
    description: m.project_virastack_description,
    site: virastackPage(""),
    github: "https://github.com/virastack"
  }
}
