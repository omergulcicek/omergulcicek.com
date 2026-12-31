import { Portre } from "portre/react"

import { PORTRE_ID } from "@/constants/portre.constants"
import { siteConfig } from "@/config/site.config"

/** `<PortreAvatar>`: the live portrait of Ömer, from head to toe. */
export function PortreDemo() {
  return (
    <div className="flex justify-center">
      <Portre id={PORTRE_ID} title={siteConfig.name} size={320} fullBody />
    </div>
  )
}
