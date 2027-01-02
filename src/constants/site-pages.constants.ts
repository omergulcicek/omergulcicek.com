import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

/** A function of the locale, because the sitemap and llms.txt read pages outside their own locale. */
type LocalizedText = (locale: Locale) => string

export type SitePage = {
  /** Without the locale prefix. */
  path: string
  title: LocalizedText
  /** For search engines and shared links, at most 155 characters. */
  description: LocalizedText
  /** What the page is called where its place on the site is shown. */
  label: LocalizedText
  /** The schema.org type. */
  type: "WebPage" | "ProfilePage" | "CollectionPage"
}

/** Every page except the posts: the source of their meta tags, the sitemap and llms.txt. */
export const SITE_PAGES = {
  home: {
    path: "/",
    title: (locale) => m.meta_home_title({}, { locale }),
    description: (locale) => m.site_description({}, { locale }),
    label: () => "Ömer Gülçiçek",
    type: "WebPage"
  },
  about: {
    path: "/about",
    title: (locale) => m.meta_about_title({}, { locale }),
    description: (locale) => m.meta_about_description({}, { locale }),
    label: (locale) => m.nav_about({}, { locale }),
    type: "ProfilePage"
  },
  experiences: {
    path: "/experiences",
    title: (locale) => m.meta_experiences_title({}, { locale }),
    description: (locale) => m.meta_experiences_description({}, { locale }),
    label: (locale) => m.experiences_title({}, { locale }),
    type: "WebPage"
  },
  projects: {
    path: "/projects",
    title: (locale) => m.meta_projects_title({}, { locale }),
    description: (locale) => m.meta_projects_description({}, { locale }),
    label: (locale) => m.nav_projects({}, { locale }),
    type: "CollectionPage"
  },
  blog: {
    path: "/blog",
    title: (locale) => m.meta_blog_title({}, { locale }),
    description: (locale) => m.meta_blog_description({}, { locale }),
    label: (locale) => m.nav_blog({}, { locale }),
    type: "CollectionPage"
  },
  notes: {
    path: "/notes",
    title: (locale) => m.meta_notes_title({}, { locale }),
    description: (locale) => m.meta_notes_description({}, { locale }),
    label: (locale) => m.nav_notes({}, { locale }),
    type: "CollectionPage"
  },
  library: {
    path: "/library",
    title: (locale) => m.meta_library_title({}, { locale }),
    description: (locale) => m.meta_library_description({}, { locale }),
    label: (locale) => m.library_title({}, { locale }),
    type: "CollectionPage"
  },
  films: {
    path: "/films",
    title: (locale) => m.meta_films_title({}, { locale }),
    description: (locale) => m.meta_films_description({}, { locale }),
    label: (locale) => m.films_title({}, { locale }),
    type: "CollectionPage"
  },
  journey: {
    path: "/journey",
    title: (locale) => m.meta_journey_title({}, { locale }),
    description: (locale) => m.meta_journey_description({}, { locale }),
    label: (locale) => m.journey_title({}, { locale }),
    type: "WebPage"
  },
  uses: {
    path: "/uses",
    title: (locale) => m.meta_uses_title({}, { locale }),
    description: (locale) => m.meta_uses_description({}, { locale }),
    label: (locale) => m.uses_title({}, { locale }),
    type: "WebPage"
  },
  bookmarks: {
    path: "/bookmarks",
    title: (locale) => m.meta_bookmarks_title({}, { locale }),
    description: (locale) => m.meta_bookmarks_description({}, { locale }),
    label: (locale) => m.bookmarks_title({}, { locale }),
    type: "CollectionPage"
  },
  brand: {
    path: "/brand",
    title: (locale) => m.meta_brand_title({}, { locale }),
    description: (locale) => m.meta_brand_description({}, { locale }),
    label: (locale) => m.nav_brand({}, { locale }),
    type: "WebPage"
  },
  privacy: {
    path: "/privacy",
    title: (locale) => m.privacy_title({}, { locale }),
    description: (locale) => m.privacy_description({}, { locale }),
    label: (locale) => m.privacy_title({}, { locale }),
    type: "CollectionPage"
  },
  privacyPelerin: {
    path: "/privacy/pelerin",
    title: (locale) => m.privacy_pelerin_title({}, { locale }),
    description: (locale) => m.privacy_pelerin_description({}, { locale }),
    label: (locale) => m.privacy_pelerin_title({}, { locale }),
    type: "WebPage"
  },
  privacyPortre: {
    path: "/privacy/portre",
    title: (locale) => m.privacy_portre_title({}, { locale }),
    description: (locale) => m.meta_privacy_portre_description({}, { locale }),
    label: (locale) => m.privacy_portre_title({}, { locale }),
    type: "WebPage"
  },
  privacySiper: {
    path: "/privacy/siper",
    title: (locale) => m.privacy_siper_title({}, { locale }),
    description: (locale) => m.privacy_siper_description({}, { locale }),
    label: (locale) => m.privacy_siper_title({}, { locale }),
    type: "WebPage"
  }
} as const satisfies Record<string, SitePage>
