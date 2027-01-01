import { PrivacyPolicy } from "@/features/privacy/components/PrivacyPolicy"
import * as m from "@/paraglide/messages.js"

/** The policy App Store Connect links to for the game. Each line states what the app's code does. */
export function PelerinPolicy() {
  return (
    <PrivacyPolicy
      title={m.privacy_pelerin_title()}
      description={m.privacy_pelerin_description()}
      intro={m.privacy_pelerin_intro()}
      sections={[
        {
          id: "data",
          title: m.privacy_pelerin_data_title(),
          items: [m.privacy_pelerin_data_none(), m.privacy_pelerin_data_ads()]
        },
        {
          id: "phone",
          title: m.privacy_pelerin_phone_title(),
          items: [
            m.privacy_pelerin_phone_items(),
            m.privacy_pelerin_phone_games(),
            m.privacy_pelerin_phone_delete()
          ]
        },
        {
          id: "game-center",
          title: m.privacy_pelerin_gc_title(),
          items: [
            m.privacy_pelerin_gc_optional(),
            m.privacy_pelerin_gc_sent(),
            m.privacy_pelerin_gc_ranking(),
            m.privacy_pelerin_gc_apple()
          ]
        },
        {
          id: "sharing",
          title: m.privacy_pelerin_share_title(),
          items: [m.privacy_pelerin_share_score(), m.privacy_pelerin_share_testflight()]
        }
      ]}
      updated={m.privacy_pelerin_updated()}
    />
  )
}
