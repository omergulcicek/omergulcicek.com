type Brand = { name: string; href?: string }

export type Experience = {
  id: string
  company: string
  /** The company's site, left out when it has none that works. */
  href?: string
  /** The brands or products the work was for, shown muted beside the company. */
  brands?: readonly Brand[]
  /** One logo, or two for work spread across two projects. */
  logos: readonly [string, string?]
  /** The color of the logo, for the lanyard on the cover. */
  color: string
  role: string
  /** `YYYY-MM`. */
  startDate: string
  /** `YYYY-MM`, or `null` while the role is current. */
  endDate: string | null
  /** What the badge says in place of the start year, for a role that goes on. */
  since?: string
  /**
   * What came of the role; its `*emphasized*` parts are highlighted. The early roles have none
   * and get a list of their own.
   */
  summary?: string
}
