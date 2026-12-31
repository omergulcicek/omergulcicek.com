import type { ComponentProps, ComponentType } from "react"

import { LogoStory } from "@/components/shared/LogoStory"
import { AddressDemo } from "@/features/blog/components/demos/AddressDemo"
import { ButtonHierarchyDemo } from "@/features/blog/components/demos/ButtonHierarchyDemo"
import {
  ClipPathDemo,
  CornerShapeDemo,
  PickerIconDemo,
  SiblingIndexDemo,
  StretchDemo,
  TextBoxDemo
} from "@/features/blog/components/demos/CssDemos"
import { GitscoutCardsDemo } from "@/features/blog/components/demos/GitscoutCardsDemo"
import { MaskDemo } from "@/features/blog/components/demos/MaskDemo"
import { PasswordDemo } from "@/features/blog/components/demos/PasswordDemo"
import { PortreDemo } from "@/features/blog/components/demos/PortreDemo"
import { PortrePeopleDemo } from "@/features/blog/components/demos/PortrePeopleDemo"
import { TokenDemo } from "@/features/blog/components/demos/TokenDemo"
import { BarChart } from "@/features/blog/components/mdx/BarChart"
import { BookInfo } from "@/features/blog/components/mdx/BookInfo"
import { ButtonVariants } from "@/features/blog/components/mdx/ButtonVariants"
import { CardFan } from "@/features/blog/components/mdx/CardFan"
import { ChatGroup, ChatMessage, ChatSystem } from "@/features/blog/components/mdx/ChatGroup"
import { CodeBlock } from "@/features/blog/components/mdx/CodeBlock"
import { GitscoutFlow } from "@/features/blog/components/mdx/GitscoutFlow"
import { Island } from "@/features/blog/components/mdx/Island"
import { LineChart } from "@/features/blog/components/mdx/LineChart"
import { Lineup } from "@/features/blog/components/mdx/Lineup"
import { LinksReview } from "@/features/blog/components/mdx/LinksReview"
import { MediaInfo } from "@/features/blog/components/mdx/MediaInfo"
import { Notice } from "@/features/blog/components/mdx/Notice"
import type { GetPostImage } from "@/features/blog/components/mdx/post-image.types"
import { PostEmbed, PostVideo } from "@/features/blog/components/mdx/PostEmbed"
import { PostIcon } from "@/features/blog/components/mdx/PostIcon"
import { ImageStrip, PostFigure } from "@/features/blog/components/mdx/PostImage"
import { PostShape } from "@/features/blog/components/mdx/PostShape"
import { EqualColumns, MdxTable, PostTable } from "@/features/blog/components/mdx/PostTable"
import { ResultBar } from "@/features/blog/components/mdx/ResultBar"
import { SeasonCard } from "@/features/blog/components/mdx/SeasonCard"
import { Squad } from "@/features/blog/components/mdx/Squad"
import { TierList } from "@/features/blog/components/mdx/TierList"
import type { DemoName } from "@/features/blog/constants/demos.constants"
import type { Locale } from "@/paraglide/runtime.js"

/** The demos by the names the posts use. `demo-loaders.ts` starts the same ones in the browser. */
const DEMOS: [component: string, name: DemoName, Demo: ComponentType<{ locale: Locale }>][] = [
  ["ButtonHierarchyDemo", "button-hierarchy", ButtonHierarchyDemo],
  ["ClipPath", "clip-path", ClipPathDemo],
  ["CornerShape", "corner-shape", CornerShapeDemo],
  ["GitscoutCards", "gitscout-cards", GitscoutCardsDemo],
  ["LogoStory", "logo-story", LogoStory],
  ["PickerIcon", "picker-icon", PickerIconDemo],
  ["PortreAvatar", "portre", PortreDemo],
  ["PortrePeople", "portre-people", PortrePeopleDemo],
  ["SiblingIndex", "sibling-index", SiblingIndexDemo],
  ["Stretch", "stretch", StretchDemo],
  ["TextBox", "text-box", TextBoxDemo],
  ["TokenDemo", "token", TokenDemo],
  ["ViraAddressDemo", "address", AddressDemo],
  ["ViraMaskDemo", "mask", MaskDemo],
  ["ViraPasswordDemo", "password", PasswordDemo]
]

type Bound = "getImage" | "locale"

/** Everything a post can use in its MDX, bound to its language and images. */
export function getMdxComponents(locale: Locale, getImage: GetPostImage) {
  const bound = { locale, getImage }

  return {
    // What Markdown writes.
    pre: (props: ComponentProps<"pre">) => <CodeBlock {...props} locale={locale} />,
    table: PostTable,
    img: ({ src, alt }: ComponentProps<"img">) => {
      const image = typeof src === "string" ? getImage(src) : null
      return <img src={src} {...image} alt={alt} loading="lazy" decoding="async" />
    },
    // What `rehypePostElements` renames.
    PostEmbed,
    PostFigure: (props: Omit<ComponentProps<typeof PostFigure>, Bound>) => (
      <PostFigure {...props} {...bound} />
    ),
    PostShape,
    PostVideo,
    // What the posts use by name.
    BarChart,
    BlogNotice: Notice,
    BookInfo: (props: Omit<ComponentProps<typeof BookInfo>, Bound>) => (
      <BookInfo {...props} locale={locale} />
    ),
    ButtonVariants: () => <ButtonVariants locale={locale} />,
    CardFan: (props: Omit<ComponentProps<typeof CardFan>, Bound>) => (
      <CardFan {...props} getImage={getImage} />
    ),
    ChartAreaLinear: (props: Omit<ComponentProps<typeof LineChart>, Bound>) => (
      <LineChart {...props} locale={locale} />
    ),
    ChatGroup,
    ChatMessage,
    ChatSystem,
    EqualColumns,
    GitscoutFlow: () => <GitscoutFlow locale={locale} />,
    Icon: PostIcon,
    ImagesCarousel: (props: Omit<ComponentProps<typeof ImageStrip>, Bound>) => (
      <ImageStrip {...props} {...bound} />
    ),
    Lineup: (props: Omit<ComponentProps<typeof Lineup>, Bound>) => <Lineup {...props} {...bound} />,
    LinksReview,
    MdxTable,
    MediaInfo: (props: Omit<ComponentProps<typeof MediaInfo>, Bound>) => (
      <MediaInfo {...props} locale={locale} />
    ),
    ResultBar: (props: Omit<ComponentProps<typeof ResultBar>, Bound>) => (
      <ResultBar {...props} locale={locale} />
    ),
    SeasonCard: () => <SeasonCard locale={locale} />,
    Squad: (props: Omit<ComponentProps<typeof Squad>, Bound>) => (
      <Squad {...props} getImage={getImage} />
    ),
    TierList,
    ...Object.fromEntries(
      DEMOS.map(([component, name, Demo]) => [
        component,
        () => (
          <Island name={name} locale={locale}>
            <Demo locale={locale} />
          </Island>
        )
      ])
    )
  }
}
