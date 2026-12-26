import { createFileRoute } from "@tanstack/react-router"

import { MAIN_CONTENT_ID } from "@/constants/site-nav.constants"
import { SITE_PAGES } from "@/constants/site-pages.constants"
import { pageHead } from "@/config/seo.config"

import { AllFilms } from "@/features/films/components/AllFilms"

export const Route = createFileRoute("/{-$lang}/films")({
  head: () => pageHead(SITE_PAGES.films),
  component: FilmsPage
})

function FilmsPage() {
  return (
    <main
      id={MAIN_CONTENT_ID}
      className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-14 px-4 py-12 sm:gap-20 sm:px-6 md:px-0"
    >
      <AllFilms />
    </main>
  )
}
