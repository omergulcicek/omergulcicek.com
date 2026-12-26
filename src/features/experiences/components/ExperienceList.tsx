import { Fragment } from "react"

import { cn } from "cn"

import { EmphasizedText } from "@/components/shared/EmphasizedText"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { CompanyLink } from "@/features/experiences/components/CompanyLink"
import { ExperienceLogo } from "@/features/experiences/components/ExperienceLogo"
import { getExperiences } from "@/features/experiences/constants/experiences.constants"
import { formatMonth } from "@/features/experiences/helpers/format-month"
import type { Experience } from "@/features/experiences/types/experience.types"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

type TitleLevel = "h2" | "h3"

/** The recent roles with what came of them, then the early ones in a compact list of their own. */
export function ExperienceList() {
  const experiences = getExperiences()

  return (
    <div className="flex flex-col gap-16">
      <Timeline experiences={experiences.filter(({ summary }) => summary)} titleAs="h2" />
      <section aria-labelledby="experiences-earlier" className="flex flex-col gap-7">
        <SectionHeader id="experiences-earlier" title={m.experiences_earlier()} />
        <Timeline experiences={experiences.filter(({ summary }) => !summary)} titleAs="h3" />
      </section>
    </div>
  )
}

type TimelineProps = { experiences: Experience[]; titleAs: TitleLevel }

/** The companies on one line, from the newest to the first. */
function Timeline({ experiences, titleAs }: TimelineProps) {
  return (
    <ol className="flex flex-col">
      {experiences.map((experience) => (
        <li
          key={experience.id}
          className={cn(
            "group relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 last:pb-0",
            experience.summary ? "pb-12" : "pb-8"
          )}
        >
          {/* From one logo to the next, with the same gap at both ends. */}
          <span
            aria-hidden
            className="absolute top-12 bottom-2 left-5 w-px -translate-x-1/2 bg-border group-last:hidden"
          />
          <ExperienceLogo logos={experience.logos} />
          <ExperienceItem experience={experience} titleAs={titleAs} />
        </li>
      ))}
    </ol>
  )
}

type ExperienceItemProps = { experience: Experience; titleAs: TitleLevel }

function ExperienceItem({ experience, titleAs: Title }: ExperienceItemProps) {
  const { company, href: companyHref, brands = [], role, startDate, endDate, summary } = experience

  return (
    <article className="grid gap-x-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline">
      {/* The early companies are set lighter, so the title of their list stands above them. */}
      <Title className={cn("leading-snug text-balance", summary ? "font-medium" : "font-normal")}>
        <CompanyLink href={companyHref}>{company}</CompanyLink>
        {brands.length > 0 && " "}
        {/* Two brands do not fit beside the company on the phone and take a line of their own. */}
        <span
          className={cn(
            "font-normal text-muted-foreground",
            brands.length > 1 && "max-sm:block max-sm:[&>:first-child]:hidden"
          )}
        >
          {brands.map(({ name, href }, index) => (
            <Fragment key={name}>
              <span>{index > 0 && " "}· </span>
              <CompanyLink href={href}>{name}</CompanyLink>
            </Fragment>
          ))}
        </span>
      </Title>
      <p className="mt-0.5 text-sm text-foreground/85 sm:col-span-2">{role}</p>
      <p className="mt-0.5 font-mono text-mono-sm text-muted-foreground sm:col-start-2 sm:row-start-1 sm:mt-0">
        <time dateTime={startDate}>{formatMonth(startDate, getLocale())}</time>
        {" - "}
        {endDate ? (
          <time dateTime={endDate}>{formatMonth(endDate, getLocale())}</time>
        ) : (
          m.experiences_present()
        )}
      </p>
      {summary && (
        <p className="mt-3 max-w-[35rem] leading-relaxed text-balance text-muted-foreground sm:col-span-2">
          <EmphasizedText message={summary} />
        </p>
      )}
    </article>
  )
}
