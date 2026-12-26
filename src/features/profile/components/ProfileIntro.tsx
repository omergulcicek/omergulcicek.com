import { siteConfig } from "@/config/site.config"

import { EmphasizedText } from "@/components/shared/EmphasizedText"
import { ProfileLinks } from "@/features/profile/components/ProfileLinks"
import * as m from "@/paraglide/messages.js"

export function ProfileIntro() {
  return (
    <section aria-labelledby="profile-name" className="flex flex-col gap-6">
      <div className="flex flex-col gap-5">
        <h1 id="profile-name" className="text-3xl font-medium tracking-tighter text-balance">
          {siteConfig.name}
        </h1>
        <p className="max-w-[35rem] text-lg leading-relaxed text-balance text-muted-foreground">
          <EmphasizedText message={m.profile_intro()} />
        </p>
      </div>
      <ProfileLinks />
    </section>
  )
}
