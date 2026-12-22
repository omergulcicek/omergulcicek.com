/** The footnotes, or the heading an older post lists its sources under. */
const SOURCES_START =
  /<section data-footnotes|<h[23][^>]* id="(?:kaynak|kaynaklar|sources|references)"/

/** Cuts the HTML of a post before its sources. Without any, the second part is empty. */
export function splitSources(html: string) {
  const start = html.search(SOURCES_START)
  if (start === -1) return { text: html, sources: "" }

  const sources = html.slice(start)
  return {
    text: html.slice(0, start),
    // An older post's list looks like the footnotes.
    sources: sources.startsWith("<section")
      ? sources
      : `<section class="footnotes">${sources}</section>`
  }
}
