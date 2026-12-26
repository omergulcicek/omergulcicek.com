import { createCsrfMiddleware, createMiddleware, createStart } from "@tanstack/react-start"

import { getLegacyRedirect } from "@/helpers/get-legacy-redirect"

/** The addresses of earlier versions of the site move for good before any route sees them. */
const legacyRedirectMiddleware = createMiddleware().server(({ next, request }) => {
  const target = getLegacyRedirect(new URL(request.url))
  if (target === null) return next()

  return new Response(null, { status: 301, headers: { Location: target } })
})

/** A custom `src/start.ts` turns off TanStack Start's automatic CSRF protection, so it is added here. */
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn"
})

export const startInstance = createStart(() => ({
  requestMiddleware: [legacyRedirectMiddleware, csrfMiddleware]
}))
