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

import { Apple } from "@/components/ui/svgs/apple"
import { ClaudeAiIcon } from "@/components/ui/svgs/claudeAiIcon"
import { GithubLight } from "@/components/ui/svgs/githubLight"
import { GoogleCalendar } from "@/components/ui/svgs/googleCalendar"
import { MicrosoftOutlook } from "@/components/ui/svgs/microsoftOutlook"
import { Spotify } from "@/components/ui/svgs/spotify"
import { Youtube } from "@/components/ui/svgs/youtube"

type HeadingIcon =
  /** A Lucide icon or an svgl logo, drawn inline. */
  | { kind: "svg"; Icon: LucideIcon | ((props: SVGProps<SVGSVGElement>) => React.JSX.Element) }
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
  virastack: { kind: "image", src: "/media/company/virastack-112.webp" },
  gitscout: { kind: "image", src: "/media/company/gitscout-112.webp" }
} as const satisfies Record<string, HeadingIcon>

export type HeadingIconName = keyof typeof HEADING_ICONS
