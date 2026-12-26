import type { ComponentType } from "react"

import { siteConfig } from "@/config/site.config"

import { GithubIcon } from "@/components/shared/icons/github"
import { LinkedinIcon } from "@/components/shared/icons/linkedin"
import { XIcon } from "@/components/shared/icons/x"

type ProfileLink = {
  href: string
  label: string
  icon: ComponentType<{ className?: string }>
  /** The brand color of the icon tile. */
  tileClassName: string
}

export const PROFILE_LINKS: readonly ProfileLink[] = [
  {
    href: siteConfig.links.github,
    label: "GitHub",
    icon: GithubIcon,
    tileClassName: "bg-brand-github text-white"
  },
  {
    href: siteConfig.links.x,
    label: "X",
    icon: XIcon,
    tileClassName: "bg-white text-black"
  },
  {
    href: siteConfig.links.linkedin,
    label: "LinkedIn",
    icon: LinkedinIcon,
    tileClassName: "bg-brand-linkedin text-white"
  }
]

/** Linked inside the about page's text, not in the home page's list. */
export const INSTAGRAM_PROFILE_URL = "https://instagram.com/omerilekesfet"
export const CHESS_PROFILE_URL = "https://chess.com/member/omergulcicek"
