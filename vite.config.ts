import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import { paraglideVitePlugin } from "@inlang/paraglide-js"
import babel from "@rolldown/plugin-babel"
import tailwindcss from "@tailwindcss/vite"
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react"
import { nitro } from "nitro/vite"
import { defineConfig } from "vite"

import { getPrerenderRoutes } from "./scripts/prerender-routes.ts"
import { shareCards } from "./scripts/share-cards-plugin.ts"

/** The function that renders pages on request. Nitro names it. */
const SERVER_FUNCTION = "/__server"

/** A page with a filter in its address is rendered on request: its file only holds the full list. */
const renderFiltered = (pages: string, key: string) => ({
  src: `^/(?:en/)?(?:${pages})$`,
  has: [{ type: "query" as const, key }],
  dest: SERVER_FUNCTION
})

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart(),
    // Picks the deploy target from the build environment (Vercel sets VERCEL=1).
    nitro({
      // Pages are written as files at build time. The server is left with the old addresses, the
      // 404 page, filtered lists and the data of navigations inside the site.
      prerender: { routes: getPrerenderRoutes(import.meta.dirname), failOnError: true },
      routeRules: {
        // Set here and not in a middleware, which static files never pass through.
        "/**": {
          headers: {
            "X-Frame-Options": "DENY",
            "X-Content-Type-Options": "nosniff",
            "Referrer-Policy": "strict-origin-when-cross-origin",
            "Permissions-Policy": "camera=(), microphone=(), geolocation=()"
          }
        },
        // Their names never change, so a changed picture may show a day late.
        "/media/**": {
          headers: { "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" }
        },
        // The data only changes with a deploy, which starts with an empty CDN cache.
        "/_serverFn/**": {
          headers: { "Cache-Control": "public, max-age=0, s-maxage=31536000, must-revalidate" }
        }
      },
      vercel: {
        config: {
          version: 3,
          routes: [
            // A static file answers with and without the last slash, so one of the two moves.
            {
              src: "^/((?:[a-z0-9_-]+/)*[a-z0-9_-]+)/$",
              status: 308,
              headers: { Location: "/$1" }
            },
            renderFiltered("blog|notes", "tag"),
            renderFiltered("library", "genre"),
            renderFiltered("library", "q"),
            renderFiltered("bookmarks", "category")
          ]
        }
      }
    }),
    viteReact(),
    babel({ presets: [reactCompilerPreset()] }),
    shareCards(),
    paraglideVitePlugin({
      project: "./project.inlang",
      outdir: "./src/paraglide",
      // The URL alone decides the language: no redirect ever comes from a cookie or a header.
      strategy: ["url", "baseLocale"],
      urlPatterns: [
        // Without this entry, the English home page comes out as `/en/`, which the router redirects.
        {
          pattern: "/",
          localized: [
            ["en", "/en"],
            ["tr", "/"]
          ]
        },
        {
          pattern: "/:path(.*)?",
          localized: [
            ["en", "/en/:path(.*)?"],
            ["tr", "/:path(.*)?"]
          ]
        }
      ]
    })
  ]
})

export default config
