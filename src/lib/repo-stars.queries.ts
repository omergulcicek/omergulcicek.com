import { queryOptions } from "@tanstack/react-query"
import { createServerFn } from "@tanstack/react-start"
import { setResponseHeader } from "@tanstack/react-start/server"

import { STARS_CACHE_SECONDS } from "@/constants/repo-stars.constants"

import { readRepoStars } from "@/lib/repo-stars.server"

const STALE_SECONDS = 24 * 60 * 60

/** One answer for everyone: the CDN keeps it as long as the server does, and shows it while it gets a new one. */
const getRepoStars = createServerFn({ method: "GET" }).handler(() => {
  setResponseHeader(
    "Vercel-CDN-Cache-Control",
    `max-age=${STARS_CACHE_SECONDS}, stale-while-revalidate=${STALE_SECONDS}`
  )
  return readRepoStars()
})

export const repoStarsQueryOptions = queryOptions({
  queryKey: ["repo-stars"],
  queryFn: ({ signal }) => getRepoStars({ signal }),
  staleTime: STARS_CACHE_SECONDS * 1000
})
