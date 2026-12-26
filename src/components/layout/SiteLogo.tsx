import { Link } from "@tanstack/react-router"
import { Portre } from "portre/react"

import { PORTRE_ID } from "@/constants/portre.constants"
import { siteConfig } from "@/config/site.config"

import { getLangParam } from "@/helpers/localized-url"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger
} from "@/components/ui/context-menu"
import * as m from "@/paraglide/messages.js"

/** The link to the home page. A right click on it, or a long press, offers the brand page. */
export function SiteLogo() {
  const params = { lang: getLangParam() }

  return (
    <ContextMenu>
      <ContextMenuTrigger
        render={
          <Link
            to="/{-$lang}"
            params={params}
            activeOptions={{ exact: true }}
            aria-label={m.nav_home_label({ name: siteConfig.name })}
          />
        }
        className="block shrink-0 rounded-md transition-[scale] duration-200 ease-out outline-none hover:scale-105 focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none"
      >
        <Portre id={PORTRE_ID} size={28} popOut animated={false} />
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem render={<Link to="/{-$lang}/brand" params={params} />}>
          {m.nav_brand()}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
