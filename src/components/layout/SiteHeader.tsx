import type { ReactNode } from "react"

import { Link } from "@tanstack/react-router"

import { MAIN_CONTENT_ID } from "@/constants/site-nav.constants"
import { siteConfig } from "@/config/site.config"

import avatar from "@/assets/avatar.webp"
import { getLangParam } from "@/helpers/localized-url"

import { SiteNav } from "@/components/layout/SiteNav"
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher"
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
        <Link
          to="/{-$lang}"
          params={{ lang: getLangParam() }}
          activeOptions={{ exact: true }}
          aria-label={m.nav_home_label({ name: siteConfig.name })}
          className="shrink-0 rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <img
            src={avatar}
            alt=""
            width={28}
            height={28}
            className="size-7 rounded-md outline -outline-offset-1 outline-foreground/10"
          />
        </Link>
        {/* The narrow gaps let the whole row fit on a 375px screen. */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-6">
          <SiteNav />
          {search}
          <LanguageSwitcher />
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px animate-header-line bg-border opacity-0"
      />
    </header>
  )
}
