import { Fragment } from "react"
import type { ReactNode } from "react"

import { Angular } from "@/components/ui/svgs/angular"
import { Astro } from "@/components/ui/svgs/astro"
import { Docusaurus } from "@/components/ui/svgs/docusaurus"
import { Lit } from "@/components/ui/svgs/lit"
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark"
import { Nuxt } from "@/components/ui/svgs/nuxt"
import { Preact } from "@/components/ui/svgs/preact"
import { ReactDark } from "@/components/ui/svgs/reactDark"
import { ReactLight } from "@/components/ui/svgs/reactLight"
import { Remix } from "@/components/ui/svgs/remix"
import { Solidjs } from "@/components/ui/svgs/solidjs"
import { Svelte } from "@/components/ui/svgs/svelte"
import { TanstackDark } from "@/components/ui/svgs/tanstackDark"
import { TanstackLight } from "@/components/ui/svgs/tanstackLight"
import { Vue } from "@/components/ui/svgs/vue"

const logoClass = "size-4 shrink-0"

/** A logo drawn twice, one per theme, so it never needs JavaScript to pick. */
function themed(key: string, light: ReactNode, dark: ReactNode) {
  return (
    <Fragment key={key}>
      <span className="contents dark:hidden">{light}</span>
      <span className="hidden dark:contents">{dark}</span>
    </Fragment>
  )
}

/**
 * Logos a `<TierList>` item may name with `logo="…"`, from svgl. SvelteKit shares the Svelte
 * mark; HTMX has no svgl logo, so its item goes without one.
 */
export const TIER_LIST_LOGOS = {
  react: themed(
    "react",
    <ReactLight aria-hidden className={logoClass} />,
    <ReactDark aria-hidden className={logoClass} />
  ),
  vue: <Vue aria-hidden className={logoClass} />,
  angular: <Angular aria-hidden className={logoClass} />,
  svelte: <Svelte aria-hidden className={logoClass} />,
  solid: <Solidjs aria-hidden className={logoClass} />,
  preact: <Preact aria-hidden className={logoClass} />,
  lit: <Lit aria-hidden className={logoClass} />,
  nextjs: <NextjsIconDark aria-hidden className={logoClass} />,
  // Drawn in currentColor, so one version suits both themes.
  astro: <Astro aria-hidden className={logoClass} />,
  remix: <Remix aria-hidden className={logoClass} />,
  nuxt: <Nuxt aria-hidden className={logoClass} />,
  docusaurus: <Docusaurus aria-hidden className={logoClass} />,
  tanstack: themed(
    "tanstack",
    <TanstackLight aria-hidden className={logoClass} />,
    <TanstackDark aria-hidden className={logoClass} />
  )
} as const satisfies Record<string, ReactNode>

export type TierListLogo = keyof typeof TIER_LIST_LOGOS
