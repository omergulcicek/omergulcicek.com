import type { ReactNode } from "react"

import { DesignTokenThumbnail } from "@/features/blog/components/DesignTokenThumbnail"
import { GitscoutThumbnail } from "@/features/blog/components/GitscoutThumbnail"
import { LocalizationThumbnail } from "@/features/blog/components/LocalizationThumbnail"
import { NewLogoThumbnail } from "@/features/blog/components/NewLogoThumbnail"
import { ReactStateThumbnail } from "@/features/blog/components/ReactStateThumbnail"
import { StateOfJsThumbnail } from "@/features/blog/components/StateOfJsThumbnail"
import { ViraStackLogoThumbnail } from "@/features/blog/components/ViraStackLogoThumbnail"

/**
 * The drawings of the posts on the home page, apart from the rest so it loads only these. When a
 * post with a drawing enters the home page, a test asks to move the drawing here.
 */
export const HOME_THUMBNAILS: Partial<Record<string, ReactNode>> = {
  "yeni-logom": <NewLogoThumbnail />,
  "state-of-js-2026": <StateOfJsThumbnail />,
  "state-of-js-2026-frontend-highlights": <StateOfJsThumbnail />,
  gitscout: <GitscoutThumbnail />,
  "gitscout-github-profile-player-cards": <GitscoutThumbnail />,
  "virastack-yeni-logo": <ViraStackLogoThumbnail />,
  "virastack-new-logo": <ViraStackLogoThumbnail />,
  "design-token-mimarisi": <DesignTokenThumbnail />,
  "design-token-architecture": <DesignTokenThumbnail />,
  "react-state-yonetim-mimarisi": <ReactStateThumbnail />,
  "react-state-management-architecture": <ReactStateThumbnail />,
  "yerellestirme-ceviri-degildir": <LocalizationThumbnail />
}
