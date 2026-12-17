import type { SVGProps } from "react"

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
import type { LucideIcon } from "lucide-react"

import { Angular } from "@/components/ui/svgs/angular"
import { Apple } from "@/components/ui/svgs/apple"
import { Astro } from "@/components/ui/svgs/astro"
import { ClaudeAiIcon } from "@/components/ui/svgs/claudeAiIcon"
import { GithubLight } from "@/components/ui/svgs/githubLight"
import { GoogleCalendar } from "@/components/ui/svgs/googleCalendar"
import { Jest } from "@/components/ui/svgs/jest"
import { MicrosoftOutlook } from "@/components/ui/svgs/microsoftOutlook"
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark"
import { Playwright } from "@/components/ui/svgs/playwright"
import { ReactDark } from "@/components/ui/svgs/reactDark"
import { ReactLight } from "@/components/ui/svgs/reactLight"
import { Spotify } from "@/components/ui/svgs/spotify"
import { Svelte } from "@/components/ui/svgs/svelte"
import { TanstackDark } from "@/components/ui/svgs/tanstackDark"
import { TanstackLight } from "@/components/ui/svgs/tanstackLight"
import { Vite } from "@/components/ui/svgs/vite"
import { Vitest } from "@/components/ui/svgs/vitest"
import { Vue } from "@/components/ui/svgs/vue"
import { Youtube } from "@/components/ui/svgs/youtube"

type SvgIcon = LucideIcon | ((props: SVGProps<SVGSVGElement>) => React.JSX.Element)

type HeadingIcon =
  /** A Lucide icon or an svgl logo, drawn inline. */
  | { kind: "svg"; Icon: SvgIcon }
  /** An svgl logo with one version per theme, for marks that vanish on the other background. */
  | { kind: "themed"; Light: SvgIcon; Dark: SvgIcon }
  /** A raster logo from public/, for brands whose mark lives in another feature. */
  | { kind: "image"; src: string }

/**
 * The icons a post may put before a heading with `<Icon name="…" />`. Brands get their real
 * logo; topics get a Lucide icon. Add a name here before using it in a post.
 */
export const HEADING_ICONS = {
  target: { kind: "svg", Icon: TargetIcon },
  blog: { kind: "svg", Icon: NotebookPenIcon },
  code: { kind: "svg", Icon: CodeXmlIcon },
  career: { kind: "svg", Icon: BriefcaseIcon },
  shopping: { kind: "svg", Icon: ShoppingBasketIcon },
  home: { kind: "svg", Icon: HouseIcon },
  book: { kind: "svg", Icon: BookOpenIcon },
  chess: { kind: "svg", Icon: ChessKnightIcon },
  travel: { kind: "svg", Icon: EarthIcon },
  github: { kind: "svg", Icon: GithubLight },
  claude: { kind: "svg", Icon: ClaudeAiIcon },
  spotify: { kind: "svg", Icon: Spotify },
  youtube: { kind: "svg", Icon: Youtube },
  apple: { kind: "svg", Icon: Apple },
  "google-calendar": { kind: "svg", Icon: GoogleCalendar },
  outlook: { kind: "svg", Icon: MicrosoftOutlook },
  react: { kind: "themed", Light: ReactLight, Dark: ReactDark },
  vue: { kind: "svg", Icon: Vue },
  angular: { kind: "svg", Icon: Angular },
  svelte: { kind: "svg", Icon: Svelte },
  nextjs: { kind: "svg", Icon: NextjsIconDark },
  astro: { kind: "svg", Icon: Astro },
  tanstack: { kind: "themed", Light: TanstackLight, Dark: TanstackDark },
  vite: { kind: "svg", Icon: Vite },
  vitest: { kind: "svg", Icon: Vitest },
  jest: { kind: "svg", Icon: Jest },
  playwright: { kind: "svg", Icon: Playwright },
  virastack: { kind: "image", src: "/media/company/virastack-112.webp" },
  gitscout: { kind: "image", src: "/media/company/gitscout-112.webp" }
} as const satisfies Record<string, HeadingIcon>

export type HeadingIconName = keyof typeof HEADING_ICONS
