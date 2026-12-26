import { siteConfig } from "@/config/site.config"

import type { Locale } from "@/paraglide/runtime.js"

/** The share image of a page, drawn by `scripts/draw-share-cards.ts`. The path has no locale prefix. */
export const getShareCardUrl = (path: string, locale: Locale) =>
  `${siteConfig.url}/og/${locale}${path === "/" ? "" : path}.png`
