import { createFileRoute } from "@tanstack/react-router"

import { ICONS } from "@/constants/icons.constants"
import { siteConfig } from "@/config/site.config"

export const Route = createFileRoute("/site.webmanifest")({
  server: {
    handlers: {
      GET: async () => {
        const manifest = {
          name: siteConfig.name,
          short_name: siteConfig.shortName,
          description: siteConfig.description,
          start_url: "/",
          display: "standalone",
          background_color: "#0a0a0a",
          theme_color: "#0a0a0a",
          icons: [
            { src: ICONS.png192, sizes: "192x192", type: "image/png" },
            { src: ICONS.png512, sizes: "512x512", type: "image/png" }
          ]
        }

        return Response.json(manifest, {
          headers: { "Content-Type": "application/manifest+json; charset=utf-8" }
        })
      }
    }
  }
})
