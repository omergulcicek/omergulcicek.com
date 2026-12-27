export type SiteConfig = {
  name: string
  shortName: string
  description: string
  url: string
  apiUrl: string
  /** Proves ownership of the site to Google Search Console. */
  googleSiteVerification: string
  email: string
  links: {
    github: string
    linkedin: string
    npm: string
    /** The code of this site. */
    repo: string
    x: string
  }
}
