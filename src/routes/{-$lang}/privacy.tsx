import { createFileRoute } from "@tanstack/react-router"

import { MAIN_CONTENT_ID } from "@/constants/site-nav.constants"
import { SITE_PAGES } from "@/constants/site-pages.constants"
import { pageHead } from "@/config/seo.config"

import { PrivacyApps } from "@/features/privacy/components/PrivacyApps"

export const Route = createFileRoute("/{-$lang}/privacy")({
  head: () => pageHead(SITE_PAGES.privacy),
  component: Privacy
})

function Privacy() {
  return (
    <main
      id={MAIN_CONTENT_ID}
      className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:px-6 md:px-0"
    >
      <PrivacyApps />
    </main>
  )
}
