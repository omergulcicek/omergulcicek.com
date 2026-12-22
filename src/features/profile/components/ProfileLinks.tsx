import { MailIcon } from "lucide-react"
import { cn } from "cn"

import { siteConfig } from "@/config/site.config"

import { PROFILE_LINKS } from "@/features/profile/constants/profile-links.constants"
import * as m from "@/paraglide/messages.js"

export function ProfileLinks() {
  const links = [
    ...PROFILE_LINKS,
    {
      href: `mailto:${siteConfig.email}`,
      label: m.profile_email(),
      icon: MailIcon,
      tileClassName: "bg-secondary text-foreground"
    }
  ]

  return (
    <ul aria-label={m.profile_links_label()} className="flex flex-wrap gap-x-5 gap-y-2">
      {links.map(({ href, label, icon: Icon, tileClassName }) => (
        <li key={href}>
          <a
            href={href}
            // The mail opens in its own app, not in a tab.
            {...(href.startsWith("https") && { target: "_blank", rel: "noreferrer" })}
            className="group flex items-center gap-1.5 rounded-sm py-0.5 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:gap-2"
          >
            <span
              className={cn(
                "flex size-4.5 items-center justify-center rounded-[5px] shadow-xs ring-1 ring-foreground/10",
                tileClassName
              )}
            >
              <Icon className="size-3" />
            </span>
            <span className="underline decoration-transparent underline-offset-4 transition-colors duration-150 ease-out group-hover:decoration-muted-foreground">
              {label}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
