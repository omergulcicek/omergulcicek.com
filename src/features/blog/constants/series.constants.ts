import type { Locale } from "@/paraglide/runtime.js"

type Series = {
  label: Record<Locale, string>
  /** For a yearly series, where the latest entry matters most. */
  newestFirst?: boolean
}

/** The series named in the posts' frontmatter. One missing here shows its key. */
export const SERIES: Partial<Record<string, Series>> = {
  "site-yenileme": { label: { tr: "Site yenileme", en: "Site redesign" } },
  virastack: { label: { tr: "ViraStack", en: "ViraStack" } },
  "yillik-degerlendirme": {
    label: { tr: "Yıllık değerlendirme", en: "Year in review" },
    newestFirst: true
  }
}
