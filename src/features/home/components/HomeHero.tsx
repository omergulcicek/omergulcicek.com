import { ArrowUpRightIcon } from "lucide-react"
import { cn } from "cn"

import { me } from "@/constants/me.constants"

import { localize } from "@/helpers/localize"

import { emphasisTags } from "@/components/shared/emphasis-tags"
import { GitscoutCard } from "@/components/shared/GitscoutCard"
import { ProseLink } from "@/components/shared/ProseLink"
import { RichMessage } from "@/components/shared/RichMessage"
import { buttonVariants } from "@/components/ui/button"
import { HomeCtaButton } from "@/features/home/components/HomeCtaButton"
import { HomeSocialLinks } from "@/features/home/components/HomeSocialLinks"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

export function HomeHero() {
  const { links, hero } = me

  return (
    <section className="flex flex-col-reverse gap-8 md:flex-row md:items-start md:justify-between md:gap-12">
      <div className="flex min-w-0 flex-1 flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">{me.name}</h1>
          <p className="text-base text-muted-foreground">{localize(me.title)}</p>
        </div>
        <div className="flex flex-col gap-4 text-base text-pretty text-foreground">
          <p>
            <RichMessage
              message={localize(hero.intro)}
              tags={{
                ...emphasisTags,
                virastack: (chunk) => <ProseLink href={links.virastack}>{chunk}</ProseLink>
              }}
            />
          </p>
        </div>
        {/* Below md the two labeled buttons share a row and the profile icons center under them. */}
        <div className="grid grid-cols-2 gap-2 md:flex md:flex-wrap md:items-center">
          <HomeCtaButton />
          <HomeSocialLinks />
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-center gap-3">
        {/* One image to screen readers: the card's text only repeats the page. */}
        <div role="img" aria-label={m.hero_gitscout_card_alt()} className="[zoom:0.8] md:[zoom:1]">
          <GitscoutCard locale={getLocale()} priority />
        </div>
        <a
          href={links.gitscout}
          target="_blank"
          rel="noreferrer"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "group text-xs text-muted-foreground"
          )}
        >
          gitscout.io
          <ArrowUpRightIcon
            aria-hidden
            className="transition-[translate] duration-150 ease-out motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </section>
  )
}
