import type { ComponentType } from "react"

import type { DemoName } from "@/features/blog/constants/demos.constants"
import type { Locale } from "@/paraglide/runtime.js"

type Demo = ComponentType<{ locale: Locale }>

const loadCssDemos = () => import("@/features/blog/components/demos/CssDemos")

/** Fetches the code of a demo. Each is a file of its own, so a post only loads the ones it shows. */
export const DEMO_LOADERS: Record<DemoName, () => Promise<Demo>> = {
  address: async () => (await import("@/features/blog/components/demos/AddressDemo")).AddressDemo,
  "button-hierarchy": async () =>
    (await import("@/features/blog/components/demos/ButtonHierarchyDemo")).ButtonHierarchyDemo,
  "clip-path": async () => (await loadCssDemos()).ClipPathDemo,
  "corner-shape": async () => (await loadCssDemos()).CornerShapeDemo,
  "gitscout-cards": async () =>
    (await import("@/features/blog/components/demos/GitscoutCardsDemo")).GitscoutCardsDemo,
  "logo-story": async () => (await import("@/components/shared/LogoStory")).LogoStory,
  mask: async () => (await import("@/features/blog/components/demos/MaskDemo")).MaskDemo,
  password: async () =>
    (await import("@/features/blog/components/demos/PasswordDemo")).PasswordDemo,
  "picker-icon": async () => (await loadCssDemos()).PickerIconDemo,
  portre: async () => (await import("@/features/blog/components/demos/PortreDemo")).PortreDemo,
  "portre-people": async () =>
    (await import("@/features/blog/components/demos/PortrePeopleDemo")).PortrePeopleDemo,
  "sibling-index": async () => (await loadCssDemos()).SiblingIndexDemo,
  stretch: async () => (await loadCssDemos()).StretchDemo,
  "text-box": async () => (await loadCssDemos()).TextBoxDemo,
  token: async () => (await import("@/features/blog/components/demos/TokenDemo")).TokenDemo
}
