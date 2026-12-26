import { escapeXml } from "@/helpers/escape-xml"

export type SitemapEntry = {
  url: string
  /** An ISO date. Left out when the last change is not known: a made-up one is worse than none. */
  lastModified?: string
  alternates: { hrefLang: string; href: string }[]
}

export function buildSitemap(entries: readonly SitemapEntry[]) {
  const urls = entries.map(({ url, lastModified, alternates }) =>
    [
      "  <url>",
      `    <loc>${escapeXml(url)}</loc>`,
      ...(lastModified ? [`    <lastmod>${new Date(lastModified).toISOString()}</lastmod>`] : []),
      ...alternates.map(
        ({ hrefLang, href }) =>
          `    <xhtml:link rel="alternate" hreflang="${hrefLang}" href="${escapeXml(href)}"/>`
      ),
      "  </url>"
    ].join("\n")
  )

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`
}
