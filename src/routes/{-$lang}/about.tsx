import { createFileRoute } from "@tanstack/react-router"

import { MAIN_CONTENT_ID } from "@/constants/site-nav.constants"
import { SITE_PAGES } from "@/constants/site-pages.constants"
import { pageHead } from "@/config/seo.config"

import { AboutMe } from "@/features/profile/components/AboutMe"

export const Route = createFileRoute("/{-$lang}/about")({
  head: () => pageHead(SITE_PAGES.about),
  component: About
})

function About() {
  return (
    <main
      id={MAIN_CONTENT_ID}
      className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-20 px-4 py-12 sm:gap-24 sm:px-6 md:px-0"
    >
      <AboutMe />
    </main>
  )
}
