import { createElement } from "react"
import type { ReactElement } from "react"

import { z } from "zod"

import { CSS_DEMOS } from "@/features/blog/constants/css-demos.constants"
import { locales } from "@/paraglide/runtime.js"

/**
 * The interactive MDX components, loaded only on posts that use them. Each entry parses the
 * props the server wrote into `data-props`, since they cross from HTML back into React.
 */
type IslandLoader = () => Promise<(props: unknown) => ReactElement>

const localeSchema = z.enum(locales)

export const ISLANDS = new Map<string, IslandLoader>([
  [
    "address-demo",
    async () => {
      const { AddressDemo } = await import("@/features/blog/components/mdx/islands/AddressDemo")
      const schema = z.object({ locale: localeSchema })
      return (props) => createElement(AddressDemo, schema.parse(props))
    }
  ],
  [
    "button-hierarchy-demo",
    async () => {
      const { ButtonHierarchyDemo } =
        await import("@/features/blog/components/mdx/islands/ButtonHierarchyDemo")
      const schema = z.object({ locale: localeSchema })
      return (props) => createElement(ButtonHierarchyDemo, schema.parse(props))
    }
  ],
  [
    "css-demo",
    async () => {
      const { CssDemo } = await import("@/features/blog/components/mdx/islands/CssDemo")
      const schema = z.object({ demo: z.enum(CSS_DEMOS), locale: localeSchema })
      return (props) => createElement(CssDemo, schema.parse(props))
    }
  ],
  [
    "gitscout-cards",
    async () => {
      const { GitscoutCards } = await import("@/features/blog/components/mdx/islands/GitscoutCards")
      const schema = z.object({ locale: localeSchema })
      return (props) => createElement(GitscoutCards, schema.parse(props))
    }
  ],
  [
    "mask-demo",
    async () => {
      const { MaskDemo } = await import("@/features/blog/components/mdx/islands/MaskDemo")
      const schema = z.object({ locale: localeSchema })
      return (props) => createElement(MaskDemo, schema.parse(props))
    }
  ],
  [
    "token-demo",
    async () => {
      const { TokenDemo } = await import("@/features/blog/components/mdx/islands/TokenDemo")
      const schema = z.object({ locale: localeSchema })
      return (props) => createElement(TokenDemo, schema.parse(props))
    }
  ],
  [
    "password-demo",
    async () => {
      const { PasswordDemo } = await import("@/features/blog/components/mdx/islands/PasswordDemo")
      const schema = z.object({ locale: localeSchema })
      return (props) => createElement(PasswordDemo, schema.parse(props))
    }
  ]
])
