import type { SiteConfig } from "@/types/site-config.types"
import { env } from "@/env"

export const siteConfig: SiteConfig = {
  name: env.VITE_APP_NAME,
  description:
    "Ben Ömer Gülçiçek, yazılım mühendisiyim. Açık kaynak projelerimi, React, CSS ve yapay zekâ üzerine yazılarımı ve notlarımı burada topluyorum.",
  shortName: "Ömer Gülçiçek",
  url: env.VITE_APP_URL,
  apiUrl: env.VITE_API_URL,
  googleSiteVerification: "zmwXV_nPeKUGEdvaM6Ue26BgLZLUTuzjVVUHI6c8OO8",
  email: "iletisim@omergulcicek.com",
  links: {
    github: "https://github.com/omergulcicek",
    linkedin: "https://linkedin.com/in/omergulcicek",
    npm: "https://www.npmjs.com/~omergulcicek",
    repo: "https://github.com/omergulcicek/omergulcicek.com",
    x: "https://x.com/omergulcicek"
  }
}
