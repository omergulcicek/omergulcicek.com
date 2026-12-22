import { EarthIcon, GitCommitHorizontalIcon, RulerIcon, StarIcon } from "lucide-react"

import { GitscoutCardFace } from "@/features/blog/components/gitscout/GitscoutCardFace"
import {
  GitscoutIdentity,
  GitscoutSignature
} from "@/features/blog/components/gitscout/GitscoutCardParts"
import { useCardTilt } from "@/features/blog/hooks/use-card-tilt"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

const OLD_BADGES = [
  { hue: "ruler", Icon: RulerIcon },
  { hue: "star", Icon: StarIcon },
  { hue: "earth", Icon: EarthIcon },
  { hue: "commit", Icon: GitCommitHorizontalIcon }
]

/**
 * `<GitscoutCards>`: the card before and after its redesign. The old one keeps its light still; the
 * new one turns toward the pointer and its light follows.
 */
export function GitscoutCardsDemo({ locale }: { locale: Locale }) {
  const tiltRef = useCardTilt()
  const chip = m.gitscout_gold({}, { locale })
  const figureClass = "gs-card-size flex flex-col items-center gap-3"
  const captionClass = "text-sm text-muted-foreground"

  return (
    <div className="@container">
      <div className="flex flex-wrap justify-center gap-8">
        <figure className={figureClass}>
          <div className="gs-card-lift">
            <GitscoutCardFace
              locale={locale}
              variant="old"
              chip={chip}
              identity={
                <>
                  <p className="text-xl leading-tight font-semibold">Ömer Gülçiçek</p>
                  <p className="gs-card-muted mt-1 text-xs">
                    {m.gitscout_player_title({}, { locale })}
                  </p>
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
          <figcaption className={captionClass}>{m.gitscout_before({}, { locale })}</figcaption>
        </figure>
        <figure className={figureClass}>
          <div ref={tiltRef} className="gs-card-tilt">
            <div className="gs-card-tilt-inner">
              <GitscoutCardFace
                locale={locale}
                variant="new"
                chip={chip}
                identity={<GitscoutIdentity locale={locale} />}
                footer={<GitscoutSignature locale={locale} />}
              />
            </div>
          </div>
          <figcaption className={captionClass}>{m.gitscout_after({}, { locale })}</figcaption>
        </figure>
      </div>
    </div>
  )
}
