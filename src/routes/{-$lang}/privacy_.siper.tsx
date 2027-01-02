import { createFileRoute } from "@tanstack/react-router"

import { MAIN_CONTENT_ID } from "@/constants/site-nav.constants"
import { SITE_PAGES } from "@/constants/site-pages.constants"
import { pageHead } from "@/config/seo.config"

import { SiperPolicy } from "@/features/privacy/components/SiperPolicy"

export const Route = createFileRoute("/{-$lang}/privacy_/siper")({
  head: () => pageHead(SITE_PAGES.privacySiper),
  component: SiperPrivacy
})

function SiperPrivacy() {
  return (
    <main
      id={MAIN_CONTENT_ID}
      className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:px-6 md:px-0"
    >
      <SiperPolicy />
    </main>
  )
}
