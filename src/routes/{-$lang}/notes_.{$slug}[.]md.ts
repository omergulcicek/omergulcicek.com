import { createFileRoute } from "@tanstack/react-router"

import { postMarkdownResponse } from "@/features/blog/server/post-markdown.server"

/** A post as plain Markdown. The slug alone decides which one, so the language prefix is optional. */
export const Route = createFileRoute("/{-$lang}/notes_/{$slug}.md")({
  server: { handlers: { GET: ({ params }) => postMarkdownResponse("notes", params.slug) } }
})
