import { siteConfig } from "@/config/site.config"

import { PageHeader } from "@/components/shared/PageHeader"
import { SectionHeader } from "@/components/shared/SectionHeader"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"
import type { Locale } from "@/paraglide/runtime.js"

const APPLE_PRIVACY_URLS: Record<Locale, string> = {
  en: "https://www.apple.com/legal/privacy/en-ww/",
  tr: "https://www.apple.com/legal/privacy/tr/"
}

const TEXT_CLASS = "max-w-[35rem] leading-relaxed text-pretty text-muted-foreground"

type PrivacyPolicyProps = {
  title: string
  description: string
  intro: string
  /** A `[link label]` in an item leads to Apple's privacy policy. */
  sections: { id: string; title: string; items: string[] }[]
  updated: string
}

/** The layout every app's policy shares. App Store support links point at `#contact`. */
export function PrivacyPolicy({
  title,
  description,
  intro,
  sections,
  updated
}: PrivacyPolicyProps) {
  return (
    <article aria-labelledby="privacy-title" className="flex flex-col gap-10">
      <PageHeader id="privacy-title" title={title} description={description} />
      <p className={TEXT_CLASS}>{intro}</p>
      {sections.map((section) => (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-title`}
          className="flex flex-col gap-3"
        >
          <SectionHeader id={`${section.id}-title`} title={section.title} />
          <ul className={`flex list-disc flex-col gap-2 pl-5 ${TEXT_CLASS}`}>
            {section.items.map((item) => (
              <li key={item}>
                <LinkedText message={item} href={APPLE_PRIVACY_URLS[getLocale()]} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="flex scroll-mt-20 flex-col gap-3"
      >
        <SectionHeader id="contact-title" title={m.privacy_contact_title()} />
        <p className={TEXT_CLASS}>
          <LinkedText
            message={m.privacy_contact({ email: siteConfig.email })}
            href={`mailto:${siteConfig.email}`}
          />
        </p>
      </section>
      <p className="text-sm text-muted-foreground">{updated}</p>
    </article>
  )
}

/** A message whose `[link label]`, when it has one, leads to `href`. */
function LinkedText({ message, href }: { message: string; href: string }) {
  const [before, label, after] = message.split(/[[\]]/)
  if (!label) return message

  return (
    <>
      {before}
      <a
        href={href}
        // The mail opens in its own app, not in a tab.
        {...(href.startsWith("https") && { target: "_blank", rel: "noreferrer" })}
        className="rounded-sm text-foreground underline decoration-muted-foreground/50 underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        {label}
      </a>
      {after}
    </>
  )
}
