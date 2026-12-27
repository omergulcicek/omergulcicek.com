import { z } from "zod"

import { STARS_CACHE_SECONDS } from "@/constants/repo-stars.constants"
import { siteConfig } from "@/config/site.config"

import { api } from "@/lib/api"

const repoSchema = z.object({ stargazers_count: z.number() })

let cache: { at: number; stars: number | null } | null = null

/** The stars of this site's repo, or null when GitHub does not answer. The header works without them. */
export async function readRepoStars() {
  if (cache && Date.now() - cache.at < STARS_CACHE_SECONDS * 1000) return cache.stars

  let stars: number | null
  try {
    const { pathname } = new URL(siteConfig.links.repo)
    const repo = await api.get(`https://api.github.com/repos${pathname}`, {
      schema: repoSchema,
      timeoutMs: 5000,
      headers: { "User-Agent": "omergulcicek.com" }
    })
    stars = repo.stargazers_count
  } catch (error) {
    console.error("Could not fetch the stars of the repo", error)
    stars = cache?.stars ?? null
  }
  // No answer is kept as well, so a silent GitHub is not asked on every visit.
  cache = { at: Date.now(), stars }
  return stars
}
