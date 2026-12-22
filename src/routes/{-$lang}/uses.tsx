import { createFileRoute } from "@tanstack/react-router"

import { MAIN_CONTENT_ID } from "@/constants/site-nav.constants"
import { SITE_PAGES } from "@/constants/site-pages.constants"
import { pageHead } from "@/config/seo.config"

import { AllUses } from "@/features/uses/components/AllUses"

export const Route = createFileRoute("/{-$lang}/uses")({
  head: () => pageHead(SITE_PAGES.uses),
  component: Uses
})

function Uses() {
  return (
    <main
      id={MAIN_CONTENT_ID}
      className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-14 px-4 py-12 sm:gap-20 sm:px-6 md:px-0"
    >
      <AllUses />
    </main>
  )
}
