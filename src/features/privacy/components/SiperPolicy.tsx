import { PrivacyPolicy } from "@/features/privacy/components/PrivacyPolicy"
import * as m from "@/paraglide/messages.js"

/** The policy App Store Connect links to for the game. Each line states what the app's code does. */
export function SiperPolicy() {
  return (
    <PrivacyPolicy
      title={m.privacy_siper_title()}
      description={m.privacy_siper_description()}
      intro={m.privacy_siper_intro()}
      sections={[
        {
          id: "data",
          title: m.privacy_siper_data_title(),
          items: [m.privacy_siper_data_none(), m.privacy_siper_data_ads()]
        },
        {
          id: "phone",
          title: m.privacy_siper_phone_title(),
          items: [
            m.privacy_siper_phone_items(),
            m.privacy_siper_phone_games(),
            m.privacy_siper_phone_delete()
          ]
        },
        {
          id: "game-center",
          title: m.privacy_siper_gc_title(),
          items: [
            m.privacy_siper_gc_optional(),
            m.privacy_siper_gc_sent(),
            m.privacy_siper_gc_ranking(),
            m.privacy_siper_gc_apple()
          ]
        },
        {
          id: "sharing",
          title: m.privacy_siper_share_title(),
          items: [m.privacy_siper_share_invite(), m.privacy_siper_share_testflight()]
        }
      ]}
      updated={m.privacy_siper_updated()}
    />
  )
}
