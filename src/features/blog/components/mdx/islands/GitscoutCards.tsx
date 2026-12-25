import { EarthIcon, GitCommitHorizontalIcon, RulerIcon, StarIcon } from "lucide-react"

import { GitscoutCard } from "@/components/shared/GitscoutCard"
import { GitscoutCardFace } from "@/components/shared/GitscoutCardFace"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

type GitscoutCardsProps = { locale: Locale }

const OLD_BADGES = [
  { hue: "ruler", Icon: RulerIcon },
  { hue: "star", Icon: StarIcon },
  { hue: "earth", Icon: EarthIcon },
  { hue: "commit", Icon: GitCommitHorizontalIcon }
] as const

/**
 * `<GitscoutCards>`: the Gitscout card before and after its redesign, both hoverable. The old
 * one only rises and keeps its band of light still; the new one tilts and its light follows
 * the pointer.
 */
export function GitscoutCards({ locale }: GitscoutCardsProps) {
  const title = m.gitscout_title({}, { locale })

  return (
    <div className="not-prose @container my-6">
      <div className="flex flex-wrap justify-center gap-8">
        <figure className="gs-card-size flex flex-col items-center gap-3">
          <div className="card-lift">
            <GitscoutCardFace
              locale={locale}
              variant="old"
              identity={
                <>
                  <p className="text-xl leading-tight font-semibold">Ömer Gülçiçek</p>
                  <p className="gs-card-muted mt-1 text-xs">{title}</p>
                </>
              }
              footer={
                <>
                  <span lang="en" className="gs-card-muted font-semibold tracking-wide uppercase">
                    ViraStack
                  </span>
                  <span aria-hidden className="flex gap-1">
                    {OLD_BADGES.map(({ hue, Icon }) => (
                      <span
                        key={hue}
                        data-hue={hue}
                        className="gs-card-badge grid size-6 place-items-center rounded-full"
                      >
                        <Icon className="size-3.5" />
                      </span>
                    ))}
                  </span>
                </>
              }
            />
          </div>
          <figcaption className="text-sm text-muted-foreground">
            {m.gitscout_before({}, { locale })}
          </figcaption>
        </figure>

        <figure className="gs-card-size flex flex-col items-center gap-3">
          <GitscoutCard locale={locale} showTier={false} />
          <figcaption className="text-sm text-muted-foreground">
            {m.gitscout_after({}, { locale })}
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
