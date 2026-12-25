import { useCardTilt } from "@/hooks/use-card-tilt"

import { GitscoutCardFace } from "@/components/shared/GitscoutCardFace"
import { GitscoutVerifiedMark } from "@/components/shared/GitscoutVerifiedMark"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

type GitscoutCardProps = {
  locale: Locale
  /** For a card above the fold: its photo loads right away. */
  priority?: boolean
  /** Shows the tier label in the top right corner. */
  showTier?: boolean
}

/**
 * Ömer's Gitscout card in its current design, as on gitscout.io: it rises on hover, turns toward
 * the pointer and its light follows. One sweep of light runs when it mounts, so touch screens,
 * which have no hover, see the finish too.
 */
export function GitscoutCard({ locale, priority = false, showTier = true }: GitscoutCardProps) {
  const tiltRef = useCardTilt<HTMLDivElement>()

  return (
    <div className="card-lift">
      <div ref={tiltRef} className="gs-card-tilt">
        <div className="gs-card-tilt-inner">
          <GitscoutCardFace
            locale={locale}
            variant="new"
            priority={priority}
            chip={showTier ? undefined : null}
            identity={
              <>
                <p className="flex items-center gap-1.5 text-xl leading-tight font-semibold">
                  Ömer Gülçiçek
                  <GitscoutVerifiedMark label={m.gitscout_verified({}, { locale })} />
                </p>
                <p className="gs-card-muted mt-1 text-xs">@omergulcicek</p>
              </>
            }
            footer={
              <>
                <span className="font-medium">{m.gitscout_title({}, { locale })}</span>
                <span className="gs-card-muted font-semibold tracking-wide">gitscout.io</span>
              </>
            }
          />
        </div>
      </div>
    </div>
  )
}
