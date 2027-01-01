import { PrivacyPolicy } from "@/features/privacy/components/PrivacyPolicy"
import * as m from "@/paraglide/messages.js"

/** The same text as https://portre.io/privacy. A change there belongs here too. */
export function PortrePolicy() {
  return (
    <PrivacyPolicy
      title={m.privacy_portre_title()}
      description={m.privacy_portre_description()}
      intro={m.privacy_portre_intro()}
      sections={[
        {
          id: "app",
          title: m.privacy_portre_app_title(),
          items: [
            m.privacy_portre_app_data(),
            m.privacy_portre_app_portrait(),
            m.privacy_portre_app_photos(),
            m.privacy_portre_app_payment()
          ]
        },
        {
          id: "site",
          title: m.privacy_portre_site_title(),
          items: [
            m.privacy_portre_site_link(),
            m.privacy_portre_site_analytics(),
            m.privacy_portre_site_host()
          ]
        }
      ]}
      updated={m.privacy_portre_updated()}
    />
  )
}
