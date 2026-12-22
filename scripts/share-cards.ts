// Draws the images that show when the site's links are shared, into `public/og`. `pnpm dev` does this
// by itself when a text changes; `pnpm share-cards` is for changes made without it, and
// `pnpm share-cards --force` draws every card again. Needs Google Chrome.
import { createServer } from "vite"

import { drawShareCards } from "./draw-share-cards.ts"

const server = await createServer({ server: { port: 3900 }, logLevel: "error" })
await server.listen()

try {
  const origin = new URL(server.resolvedUrls?.local[0] ?? "http://localhost:3900").origin
  const drawn = await drawShareCards(origin, { force: process.argv.includes("--force") })
  process.stdout.write(`${drawn.length} share cards drawn\n`)
} finally {
  await server.close()
}
process.exit()
