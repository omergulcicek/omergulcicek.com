import type { QueryClient } from "@tanstack/react-query"
import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from "@tanstack/react-router"
import geistMonoCss from "@fontsource-variable/geist-mono/index.css?url"
import interLatin from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url"
import interCss from "@fontsource-variable/inter/index.css?url"

import { ICONS } from "@/constants/icons.constants"
import { feedLinks, seoHeadMeta } from "@/config/seo.config"

import appCss from "@/styles/tailwind.css?url"

import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { DefaultCatchBoundary } from "@/components/shared/DefaultCatchBoundary"
import { GoogleAnalytics } from "@/components/shared/GoogleAnalytics"
import { NotFound } from "@/components/shared/NotFound"
import { RouteAnnouncer } from "@/components/shared/RouteAnnouncer"
import { getLocale } from "@/paraglide/runtime.js"
import { SiteSearch } from "@/routes/-SiteSearch"

interface RouterContext {
  queryClient: QueryClient
}

/** A route that found nothing, or the root itself when no route has the address. */
const isNotFound = (match: { status: string; _notFound?: boolean }) =>
  match.status === "notFound" || match._notFound === true

export const Route = createRootRouteWithContext<RouterContext>()({
  head: ({ matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      ...seoHeadMeta({ isNotFound: matches.some(isNotFound) })
    ],
    links: [
      { rel: "stylesheet", href: interCss },
      // Not preloaded: its fallback is just as wide, so the swap moves nothing.
      { rel: "stylesheet", href: geistMonoCss },
      { rel: "stylesheet", href: appCss },
      // Preloading the Latin file keeps the swap from shifting the first paint.
      {
        rel: "preload",
        href: interLatin,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous"
      },
      { rel: "icon", href: ICONS.ico, sizes: "16x16 32x32 48x48" },
      { rel: "icon", href: ICONS.png32, type: "image/png", sizes: "32x32" },
      { rel: "icon", href: ICONS.png192, type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: ICONS.appleTouch, sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
      ...feedLinks()
    ]
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent
})

function RootComponent() {
  return (
    <>
      <GoogleAnalytics />
      <RouteAnnouncer />
      <SiteHeader search={<SiteSearch />} />
      <Outlet />
      <SiteFooter />
    </>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  const lang = getLocale()
  return (
    <html lang={lang} className="dark h-full scheme-dark" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="flex min-h-full flex-col font-sans antialiased" suppressHydrationWarning>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
