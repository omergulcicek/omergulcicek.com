import type { ReactNode } from "react"

import { MAIN_CONTENT_ID } from "@/constants/site-nav.constants"

import { GithubStarButton } from "@/components/layout/GithubStarButton"
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher"
import { SiteLogo } from "@/components/layout/SiteLogo"
import { SiteNav } from "@/components/layout/SiteNav"
import * as m from "@/paraglide/messages.js"

type SiteHeaderProps = {
  /** The search button. The root passes it in, since it reads every feature. */
  search?: ReactNode
}

export function SiteHeader({ search }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md">
      <a
        href={`#${MAIN_CONTENT_ID}`}
        className="sr-only rounded-md bg-primary text-sm font-medium text-primary-foreground focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:px-3 focus:py-2"
      >
        {m.skip_to_content()}
      </a>

      <div className="mx-auto flex h-14 w-full max-w-2xl items-center justify-between gap-2 px-4 sm:px-6 md:px-0">
        <SiteLogo />
        {/* The narrow gaps let the whole row fit on a 375px screen. */}
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-4">
          <SiteNav />
          {/* The last button is as wide as its text on the column's edge. */}
          <div className="-mr-1.5 flex items-center sm:-mr-2 sm:gap-1">
            <GithubStarButton />
            <LanguageSwitcher />
            {search}
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px animate-header-line bg-border opacity-0"
      />
    </header>
  )
}
