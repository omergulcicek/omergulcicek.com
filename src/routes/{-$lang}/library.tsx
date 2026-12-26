import { createFileRoute } from "@tanstack/react-router"

import { MAIN_CONTENT_ID } from "@/constants/site-nav.constants"
import { SITE_PAGES } from "@/constants/site-pages.constants"
import { pageHead } from "@/config/seo.config"

import { Library } from "@/features/books/components/Library"
import { librarySearchSchema } from "@/features/books/schemas/book.schema"

export const Route = createFileRoute("/{-$lang}/library")({
  validateSearch: librarySearchSchema,
  head: () => pageHead(SITE_PAGES.library),
  component: LibraryPage
})

function LibraryPage() {
  return (
    <main
      id={MAIN_CONTENT_ID}
      className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-10 px-4 py-12 sm:px-6 md:px-0"
    >
      <Library />
    </main>
  )
}
