import type { Locale } from "@/paraglide/runtime.js"

/**
 * Prose words read in a minute. English counts more, shorter words for the same text (articles,
 * prepositions and auxiliaries Turkish packs into suffixes), so the same post read at one pace
 * looked half again as long in English. 240 is a common average for English prose; Turkish keeps
 * the earlier 200 until there is a measured figure for it.
 */
const WORDS_PER_MINUTE = { tr: 200, en: 240 } as const satisfies Record<Locale, number>
/** Code is read slower than prose; a line counts as this many words. */
const WORDS_PER_CODE_LINE = 4

/**
 * Minutes to read a post from its MDX: prose words at the locale's pace, code by its lines.
 * JSX tags and markdown syntax are left out of the word count. Never less than a minute.
 */
export function estimateReadingMinutes(mdx: string, locale: Locale) {
  let codeLines = 0
  const prose = mdx
    .replace(/^```[^\n]*\n([\s\S]*?)^```/gm, (_, code: string) => {
      codeLines += code.split("\n").filter((line) => line.trim() !== "").length
      return " "
    })
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`[\]()!|-]/g, " ")

  const words = prose.split(/\s+/).filter(Boolean).length

  return Math.max(
    1,
    Math.round((words + codeLines * WORDS_PER_CODE_LINE) / WORDS_PER_MINUTE[locale])
  )
}
