import type { ComponentProps } from "react"

import { AddressDemo } from "@/features/blog/components/mdx/islands/AddressDemo"
import { ButtonHierarchyDemo } from "@/features/blog/components/mdx/islands/ButtonHierarchyDemo"
import { CssDemo } from "@/features/blog/components/mdx/islands/CssDemo"
import { GitscoutCards } from "@/features/blog/components/mdx/islands/GitscoutCards"
import { MaskDemo } from "@/features/blog/components/mdx/islands/MaskDemo"
import { PasswordDemo } from "@/features/blog/components/mdx/islands/PasswordDemo"
import { TokenDemo } from "@/features/blog/components/mdx/islands/TokenDemo"
import { MdxAreaChart } from "@/features/blog/components/mdx/MdxAreaChart"
import { MdxBarChart } from "@/features/blog/components/mdx/MdxBarChart"
import { MdxBookInfo } from "@/features/blog/components/mdx/MdxBookInfo"
import { MdxButtonVariants } from "@/features/blog/components/mdx/MdxButtonVariants"
import { MdxCardFan } from "@/features/blog/components/mdx/MdxCardFan"
import { MdxChatGroup } from "@/features/blog/components/mdx/MdxChatGroup"
import { MdxChatMessage } from "@/features/blog/components/mdx/MdxChatMessage"
import { MdxChatSystem } from "@/features/blog/components/mdx/MdxChatSystem"
import { MdxEqualColumns } from "@/features/blog/components/mdx/MdxEqualColumns"
import { MdxGitscoutFlow } from "@/features/blog/components/mdx/MdxGitscoutFlow"
import { MdxHeadingIcon } from "@/features/blog/components/mdx/MdxHeadingIcon"
import { MdxImageStrip } from "@/features/blog/components/mdx/MdxImageStrip"
import { MdxIsland } from "@/features/blog/components/mdx/MdxIsland"
import { MdxLineup } from "@/features/blog/components/mdx/MdxLineup"
import { MdxLinksReview } from "@/features/blog/components/mdx/MdxLinksReview"
import { MdxMediaInfo } from "@/features/blog/components/mdx/MdxMediaInfo"
import { MdxNotice } from "@/features/blog/components/mdx/MdxNotice"
import { MdxResultBar } from "@/features/blog/components/mdx/MdxResultBar"
import { MdxSeasonCard } from "@/features/blog/components/mdx/MdxSeasonCard"
import { MdxSquad } from "@/features/blog/components/mdx/MdxSquad"
import { MdxTable } from "@/features/blog/components/mdx/MdxTable"
import { MdxTierList } from "@/features/blog/components/mdx/MdxTierList"
import type { CssDemoName } from "@/features/blog/constants/css-demos.constants"
import type { GetImageSize } from "@/features/blog/helpers/rehype-figure-captions"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

type WithoutLocale<T> = Omit<T, "locale">

function cssDemo(demo: CssDemoName, locale: Locale) {
  return function CssDemoIsland() {
    return (
      <MdxIsland name="css-demo" props={{ demo, locale }}>
        <CssDemo demo={demo} locale={locale} />
      </MdxIsland>
    )
  }
}

/**
 * The components posts use by name in their MDX, bound to the post's language. The names
 * are the ones already in the content; the components are this site's own.
 */
export function getMdxComponents(locale: Locale, getImageSize: GetImageSize) {
  return {
    BlogNotice: MdxNotice,
    BookInfo: (props: WithoutLocale<ComponentProps<typeof MdxBookInfo>>) => (
      <MdxBookInfo {...props} locale={locale} />
    ),
    MediaInfo: (props: WithoutLocale<ComponentProps<typeof MdxMediaInfo>>) => (
      <MdxMediaInfo {...props} locale={locale} />
    ),
    MdxTable,
    Icon: MdxHeadingIcon,
    LinksReview: MdxLinksReview,
    ChartAreaLinear: (props: WithoutLocale<ComponentProps<typeof MdxAreaChart>>) => (
      <MdxAreaChart {...props} locale={locale} />
    ),
    BarChart: MdxBarChart,
    TierList: MdxTierList,
    EqualColumns: MdxEqualColumns,
    ResultBar: (props: WithoutLocale<ComponentProps<typeof MdxResultBar>>) => (
      <MdxResultBar {...props} locale={locale} />
    ),
    CardFan: MdxCardFan,
    ChatGroup: MdxChatGroup,
    ChatMessage: MdxChatMessage,
    ChatSystem: MdxChatSystem,
    SeasonCard: () => <MdxSeasonCard locale={locale} />,
    GitscoutFlow: () => <MdxGitscoutFlow locale={locale} />,
    Lineup: (props: Omit<ComponentProps<typeof MdxLineup>, "hasImage">) => (
      <MdxLineup {...props} hasImage={(src) => getImageSize(src) !== null} />
    ),
    Squad: (props: Omit<ComponentProps<typeof MdxSquad>, "hasImage">) => (
      <MdxSquad {...props} hasImage={(src) => getImageSize(src) !== null} />
    ),
    ImagesCarousel: (props: Pick<ComponentProps<typeof MdxImageStrip>, "images">) => (
      <MdxImageStrip
        images={props.images}
        label={m.mdx_carousel_label({}, { locale })}
        getSize={getImageSize}
      />
    ),
    ClipPath: cssDemo("clip-path", locale),
    CornerShape: cssDemo("corner-shape", locale),
    PickerIcon: cssDemo("picker-icon", locale),
    SiblingIndex: cssDemo("sibling-index", locale),
    Stretch: cssDemo("stretch", locale),
    TextBox: cssDemo("text-box", locale),
    ViraMaskDemo: () => (
      <MdxIsland name="mask-demo" props={{ locale }}>
        <MaskDemo locale={locale} />
      </MdxIsland>
    ),
    ViraAddressDemo: () => (
      <MdxIsland name="address-demo" props={{ locale }}>
        <AddressDemo locale={locale} />
      </MdxIsland>
    ),
    ButtonVariants: () => <MdxButtonVariants locale={locale} />,
    ButtonHierarchyDemo: () => (
      <MdxIsland name="button-hierarchy-demo" props={{ locale }}>
        <ButtonHierarchyDemo locale={locale} />
      </MdxIsland>
    ),
    GitscoutCards: () => (
      <MdxIsland name="gitscout-cards" props={{ locale }}>
        <GitscoutCards locale={locale} />
      </MdxIsland>
    ),
    TokenDemo: () => (
      <MdxIsland name="token-demo" props={{ locale }}>
        <TokenDemo locale={locale} />
      </MdxIsland>
    ),
    ViraPasswordDemo: () => (
      <MdxIsland name="password-demo" props={{ locale }}>
        <PasswordDemo locale={locale} />
      </MdxIsland>
    )
  }
}
