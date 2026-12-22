import { PageHeader } from "@/components/shared/PageHeader"
import { AboutParagraph } from "@/features/profile/components/AboutParagraph"
import { AboutPhotos } from "@/features/profile/components/AboutPhotos"
import { AboutSection } from "@/features/profile/components/AboutSection"
import {
  CHESS_PROFILE_URL,
  INSTAGRAM_PROFILE_URL
} from "@/features/profile/constants/profile-links.constants"
import * as m from "@/paraglide/messages.js"

/** The content of the about page: the person behind the work, in words, with a few small photos. */
export function AboutMe() {
  return (
    <>
      <section aria-labelledby="about-title" className="flex flex-col gap-5">
        <PageHeader id="about-title" title={m.nav_about()} />
        {/* On phones the photo sits between the texts, beside them from `sm`. */}
        <div className="grid gap-y-5 sm:grid-cols-[1fr_12rem] sm:grid-rows-[auto_1fr] sm:gap-x-10">
          <AboutParagraph message={m.about_place()} />
          <div className="my-2 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:my-0">
            <AboutPhotos />
          </div>
          <AboutParagraph message={m.about_character()} />
        </div>
      </section>

      <AboutSection id="about-work" title={m.about_work_title()}>
        <AboutParagraph message={m.about_work()} links={[{ to: "/{-$lang}/experiences" }]} />
      </AboutSection>

      <AboutSection id="about-walks" title={m.about_walks_title()}>
        <AboutParagraph message={m.about_walks()} links={[{ href: INSTAGRAM_PROFILE_URL }]} />
      </AboutSection>

      <AboutSection id="about-interests" title={m.about_interests_title()}>
        <AboutParagraph
          message={m.about_interests()}
          links={[{ to: "/{-$lang}/library" }, { href: CHESS_PROFILE_URL }]}
        />
      </AboutSection>
    </>
  )
}
