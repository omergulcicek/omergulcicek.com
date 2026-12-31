import type { ComponentProps, JSX } from "react"

import {
  BookOpenIcon,
  BriefcaseIcon,
  ChessKnightIcon,
  CodeXmlIcon,
  EarthIcon,
  HouseIcon,
  NotebookPenIcon,
  ShoppingBasketIcon,
  TargetIcon
} from "lucide-react"

import { AppleIcon } from "@/components/shared/icons/apple"
import { GithubIcon } from "@/components/shared/icons/github"
import { GitscoutIcon } from "@/components/shared/icons/gitscout"
import { GoogleCalendarIcon } from "@/components/shared/icons/google-calendar"
import { MicrosoftOutlookIcon } from "@/components/shared/icons/microsoft-outlook"
import { NextjsIcon } from "@/components/shared/icons/nextjs"
import { PortreIcon } from "@/components/shared/icons/portre"
import { TakvimIcon } from "@/components/shared/icons/takvim"
import { TanStackIcon } from "@/components/shared/icons/tanstack"
import { ViraStackIcon } from "@/components/shared/icons/virastack"
import { AngularIcon } from "@/features/blog/icons/angular"
import { AstroIcon } from "@/features/blog/icons/astro"
import { ClaudeIcon } from "@/features/blog/icons/claude"
import { DocusaurusIcon } from "@/features/blog/icons/docusaurus"
import { HtmxIcon } from "@/features/blog/icons/htmx"
import { JestIcon } from "@/features/blog/icons/jest"
import { LitIcon } from "@/features/blog/icons/lit"
import { NuxtIcon } from "@/features/blog/icons/nuxt"
import { PlaywrightIcon } from "@/features/blog/icons/playwright"
import { PreactIcon } from "@/features/blog/icons/preact"
import { ReactMarkIcon } from "@/features/blog/icons/react-mark"
import { RemixIcon } from "@/features/blog/icons/remix"
import { SolidIcon } from "@/features/blog/icons/solidjs"
import { SpotifyIcon } from "@/features/blog/icons/spotify"
import { SvelteIcon } from "@/features/blog/icons/svelte"
import { ViteIcon } from "@/features/blog/icons/vite"
import { VitestIcon } from "@/features/blog/icons/vitest"
import { VueIcon } from "@/features/blog/icons/vue"
import { YoutubeIcon } from "@/features/blog/icons/youtube"

type Logo = (props: ComponentProps<"svg">) => JSX.Element

/** The topics a post marks with `<Icon name="…" />`, drawn in the text's own color. */
const TOPICS = {
  blog: NotebookPenIcon,
  book: BookOpenIcon,
  career: BriefcaseIcon,
  chess: ChessKnightIcon,
  code: CodeXmlIcon,
  home: HouseIcon,
  shopping: ShoppingBasketIcon,
  target: TargetIcon,
  travel: EarthIcon
}

/** The logos and icons the posts name in `<Icon>` and `<TierList>`. A name missing here shows none. */
export const POST_LOGOS: Partial<Record<string, Logo | (typeof TOPICS)["blog"]>> = {
  ...TOPICS,
  angular: AngularIcon,
  apple: AppleIcon,
  astro: AstroIcon,
  claude: ClaudeIcon,
  docusaurus: DocusaurusIcon,
  github: GithubIcon,
  gitscout: GitscoutIcon,
  "google-calendar": GoogleCalendarIcon,
  htmx: HtmxIcon,
  jest: JestIcon,
  lit: LitIcon,
  nextjs: NextjsIcon,
  nuxt: NuxtIcon,
  outlook: MicrosoftOutlookIcon,
  playwright: PlaywrightIcon,
  portre: PortreIcon,
  preact: PreactIcon,
  react: ReactMarkIcon,
  remix: RemixIcon,
  solid: SolidIcon,
  spotify: SpotifyIcon,
  svelte: SvelteIcon,
  takvim: TakvimIcon,
  tanstack: TanStackIcon,
  virastack: ViraStackIcon,
  vite: ViteIcon,
  vitest: VitestIcon,
  vue: VueIcon,
  youtube: YoutubeIcon
}
