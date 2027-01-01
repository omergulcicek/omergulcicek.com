import { createFileRoute } from "@tanstack/react-router"

import { MAIN_CONTENT_ID } from "@/constants/site-nav.constants"
import { SITE_PAGES } from "@/constants/site-pages.constants"
import { pageHead } from "@/config/seo.config"

import { PortrePolicy } from "@/features/privacy/components/PortrePolicy"

export const Route = createFileRoute("/{-$lang}/privacy_/portre")({
  head: () => pageHead(SITE_PAGES.privacyPortre),
  component: PortrePrivacy
})

function PortrePrivacy() {
  return (
    <main
      id={MAIN_CONTENT_ID}
      className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:px-6 md:px-0"
    >
      <PortrePolicy />
    </main>
  )
}
