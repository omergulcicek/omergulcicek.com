import { PartyPopperIcon } from "lucide-react"

import { GitscoutCardFace } from "@/features/blog/components/gitscout/GitscoutCardFace"
import {
  GitscoutIdentity,
  GitscoutSignature
} from "@/features/blog/components/gitscout/GitscoutCardParts"
import { NewYearDecorations, SnowCap } from "@/features/blog/components/gitscout/NewYearDecorations"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

/** `<SeasonCard>`: Gitscout's New Year card, with snow on its top edge. */
export function SeasonCard({ locale }: { locale: Locale }) {
  return (
    <div className="not-prose @container flex justify-center pt-3">
      <div className="gs-card-lift relative @max-xs:[zoom:0.88]">
        <GitscoutCardFace
          locale={locale}
          variant="new-year"
          chip={
            <>
              <PartyPopperIcon aria-hidden className="size-3.5" />
              {m.gitscout_new_year({}, { locale })}
            </>
          }
          identity={
            <>
              <GitscoutIdentity locale={locale} />
              <p className="gs-card-accent mt-1 text-xs font-semibold">
                {m.gitscout_new_year_wish({}, { locale })}
              </p>
            </>
          }
          footer={<GitscoutSignature locale={locale} />}
          decorations={<NewYearDecorations />}
        />
        <SnowCap />
      </div>
    </div>
  )
}
