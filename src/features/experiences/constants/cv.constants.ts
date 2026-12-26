import * as m from "@/paraglide/messages.js"

/**
 * The CV in both languages. The file names are the old site's, so links shared before still work.
 * The previews are the first pages; render them again when a PDF changes.
 */
export const CVS = {
  tr: {
    file: "/omergulcicek_cv.pdf",
    preview: "/media/cv/cv-tr.webp",
    language: m.experiences_cv_turkish,
    alt: m.experiences_cv_first_page_turkish
  },
  en: {
    file: "/omergulcicek_eng_cv.pdf",
    preview: "/media/cv/cv-en.webp",
    language: m.experiences_cv_english,
    alt: m.experiences_cv_first_page_english
  }
} as const

/** The size of both previews in pixels. */
export const CV_PREVIEW_SIZE = { width: 1040, height: 1471 } as const
