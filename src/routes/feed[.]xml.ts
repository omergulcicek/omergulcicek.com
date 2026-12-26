import { createFileRoute } from "@tanstack/react-router"

import { feedResponse } from "@/features/blog/server/feed.server"

/** The Turkish posts. */
export const Route = createFileRoute("/feed.xml")({
  server: { handlers: { GET: () => feedResponse("blog", "tr") } }
})
