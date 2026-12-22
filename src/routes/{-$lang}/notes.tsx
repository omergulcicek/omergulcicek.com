import { createFileRoute } from "@tanstack/react-router"

import { MAIN_CONTENT_ID } from "@/constants/site-nav.constants"
import { SITE_PAGES } from "@/constants/site-pages.constants"
import { pageHead } from "@/config/seo.config"

import { Pending } from "@/components/shared/Pending"
import { postsQueryOptions } from "@/features/blog/api/post.queries"
import { AllPosts } from "@/features/blog/components/AllPosts"
import { NotesStrip } from "@/features/blog/components/NotesStrip"
import { NOTE_THUMBNAILS } from "@/features/blog/constants/note-thumbnails.constants"
import { postsSearchSchema } from "@/features/blog/schemas/post.schema"
import { getLocale } from "@/paraglide/runtime.js"

export const Route = createFileRoute("/{-$lang}/notes")({
  validateSearch: postsSearchSchema,
  loader: ({ context }) =>
    context.queryClient.query({ ...postsQueryOptions("notes", getLocale()), staleTime: "static" }),
  head: () => pageHead(SITE_PAGES.notes),
  pendingComponent: Pending,
  component: Notes
})

function Notes() {
  return (
    <main
      id={MAIN_CONTENT_ID}
      className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-20 px-4 py-12 sm:gap-24 sm:px-6 md:px-0"
    >
      <AllPosts category="notes" thumbnails={NOTE_THUMBNAILS} strip={<NotesStrip />} />
    </main>
  )
}
