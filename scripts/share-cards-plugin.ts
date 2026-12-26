import { relative } from "node:path"

import type { Plugin } from "vite"

import { drawShareCards } from "./draw-share-cards.ts"

/** The files whose texts and drawings the share cards repeat. */
const SOURCES =
  /^(src\/messages\/.+\.json|content\/.+\.mdx|src\/styles\/[a-z]+-thumbnails\.css|src\/features\/blog\/.+thumbnail.*\.tsx)$/i
/** Long enough for the changed texts to reach the pages. */
const DELAY = 2000

/** Under `pnpm dev`, draws a page's share card again when a text on it changes. */
export function shareCards(): Plugin {
  return {
    name: "share-cards",
    apply: "serve",
    configureServer(server) {
      let timer: NodeJS.Timeout | undefined
      let work = Promise.resolve()

      const draw = async () => {
        const url = server.resolvedUrls?.local[0]
        if (!url) return
        try {
          const drawn = await drawShareCards(new URL(url).origin)
          if (drawn.length) server.config.logger.info(`Share cards drawn: ${drawn.join(", ")}`)
        } catch (error) {
          server.config.logger.error(`Share cards could not be drawn: ${String(error)}`)
        }
      }
      const schedule = (file: string) => {
        if (!SOURCES.test(relative(server.config.root, file))) return
        clearTimeout(timer)
        timer = setTimeout(() => {
          work = work.then(draw)
        }, DELAY)
      }

      server.watcher.on("change", schedule).on("add", schedule).on("unlink", schedule)
      server.httpServer?.on("close", () => clearTimeout(timer))
    }
  }
}
