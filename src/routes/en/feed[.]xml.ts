import { createFileRoute } from "@tanstack/react-router"

import { feedResponse } from "@/features/blog/server/feed.server"

/** The English posts. */
export const Route = createFileRoute("/en/feed.xml")({
  server: { handlers: { GET: () => feedResponse("blog", "en") } }
})
