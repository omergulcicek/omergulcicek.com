import { createFileRoute } from "@tanstack/react-router"

import { feedResponse } from "@/features/blog/server/feed.server"

/** The notes, which are only written in Turkish. */
export const Route = createFileRoute("/notes/feed.xml")({
  server: { handlers: { GET: () => feedResponse("notes", "tr") } }
})
