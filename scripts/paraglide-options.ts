import type { CompilerOptions } from "@inlang/paraglide-js"

/** Shared by Vite and `pnpm install`, so the tests see the same addresses as the site. */
export const PARAGLIDE_OPTIONS = {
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
} satisfies CompilerOptions
