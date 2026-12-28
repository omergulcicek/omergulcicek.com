import { Link } from "@tanstack/react-router"
import { ArrowRightIcon, DownloadIcon } from "lucide-react"

import { getLangParam } from "@/helpers/localized-url"

import { LogoMark } from "@/components/shared/LogoMark"
import { LogoStory } from "@/components/shared/LogoStory"
import { PageHeader } from "@/components/shared/PageHeader"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { LogoPattern } from "@/features/brand/components/LogoPattern"
import {
  LOGO_COLORS,
  LOGO_FILES,
  LOGO_PARTS,
  LOGO_POST_SLUG
} from "@/features/brand/constants/logo.constants"
import * as m from "@/paraglide/messages.js"

const LINK_CLASS =
  "group flex items-center gap-1.5 rounded-sm py-0.5 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
const LINK_TEXT_CLASS =
  "underline decoration-transparent underline-offset-4 transition-colors duration-150 ease-out group-hover:decoration-muted-foreground"

/** The logo as it comes together, what each of its parts means, its pattern, colors and files. */
export function AboutLogo() {
  const files = [
    { href: LOGO_FILES.tile, label: m.brand_download_tile() },
    { href: LOGO_FILES.mark, label: m.brand_download_mark() }
  ]

  return (
    <article aria-labelledby="brand-title" className="flex flex-col gap-14">
      <div className="flex flex-col gap-8">
        <PageHeader id="brand-title" title={m.nav_brand()} description={m.brand_description()} />
        <LogoStory />
      </div>

      <section aria-labelledby="brand-parts-title" className="flex flex-col gap-5">
        <SectionHeader id="brand-parts-title" title={m.brand_parts_title()} />
        <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {LOGO_PARTS.map(({ part, title, text }) => (
            <li key={part} className="flex gap-4">
              <LogoMark part={part} className="size-16 shrink-0" />
              <div className="flex flex-col gap-1">
                <h3 className="font-medium">{title()}</h3>
                <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
                  {text()}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="brand-pattern-title" className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <SectionHeader id="brand-pattern-title" title={m.brand_pattern_title()} />
          <p className="text-sm text-balance text-muted-foreground">{m.brand_pattern_text()}</p>
        </div>
        <LogoPattern />
      </section>

      <section aria-labelledby="brand-colors-title" className="flex flex-col gap-5">
        <SectionHeader id="brand-colors-title" title={m.brand_colors_title()} />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {LOGO_COLORS.map(({ hex, name }) => (
            <li key={hex} className="flex flex-col gap-2 text-sm">
              <span
                aria-hidden
                className="h-16 rounded-lg ring-1 ring-foreground/10 ring-inset"
                style={{ backgroundColor: hex }}
              />
              <span>{name()}</span>
              <span className="-mt-2 font-mono text-mono-sm text-muted-foreground">{hex}</span>
            </li>
          ))}
        </ul>
        <ul
          aria-label={m.brand_links_label()}
          className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm"
        >
          {files.map(({ href, label }) => (
            <li key={href}>
              <a href={href} download className={LINK_CLASS}>
                <DownloadIcon aria-hidden className="size-4 text-muted-foreground" />
                <span className={LINK_TEXT_CLASS}>{label}</span>
              </a>
            </li>
          ))}
          <li>
            <Link
              to="/{-$lang}/blog/$slug"
              params={{ lang: undefined, slug: LOGO_POST_SLUG }}
              // The post is only in Turkish, and a page in the other language needs a full load.
              reloadDocument={getLangParam() !== undefined}
              className={LINK_CLASS}
            >
              <span className={LINK_TEXT_CLASS}>{m.brand_story_link()}</span>
              <ArrowRightIcon aria-hidden className="size-4 text-muted-foreground" />
            </Link>
          </li>
        </ul>
      </section>
    </article>
  )
}
