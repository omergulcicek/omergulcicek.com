import type { ReactNode } from "react"

import { BindThumbnail } from "@/features/blog/components/BindThumbnail"
import { ClampThumbnail } from "@/features/blog/components/ClampThumbnail"
import { ColorContrastThumbnail } from "@/features/blog/components/ColorContrastThumbnail"
import { ContainerQueryThumbnail } from "@/features/blog/components/ContainerQueryThumbnail"
import { CornerShapeThumbnail } from "@/features/blog/components/CornerShapeThumbnail"
import { CssAttrThumbnail } from "@/features/blog/components/CssAttrThumbnail"
import { CssStatsThumbnail } from "@/features/blog/components/CssStatsThumbnail"
import { DebuggerThumbnail } from "@/features/blog/components/DebuggerThumbnail"
import { DropShadowThumbnail } from "@/features/blog/components/DropShadowThumbnail"
import { FastFontsThumbnail } from "@/features/blog/components/FastFontsThumbnail"
import { FocusWithinThumbnail } from "@/features/blog/components/FocusWithinThumbnail"
import { FrameworkPollThumbnail } from "@/features/blog/components/FrameworkPollThumbnail"
import { FrontendStackThumbnail } from "@/features/blog/components/FrontendStackThumbnail"
import { GitStatsApiThumbnail } from "@/features/blog/components/GitStatsApiThumbnail"
import { GitStatsThumbnail } from "@/features/blog/components/GitStatsThumbnail"
import { GridAreasThumbnail } from "@/features/blog/components/GridAreasThumbnail"
import { InputMaskThumbnail } from "@/features/blog/components/InputMaskThumbnail"
import { JqueryImportantThumbnail } from "@/features/blog/components/JqueryImportantThumbnail"
import { JsxThumbnail } from "@/features/blog/components/JsxThumbnail"
import { LazyImageThumbnail } from "@/features/blog/components/LazyImageThumbnail"
import { LogicalPropertiesThumbnail } from "@/features/blog/components/LogicalPropertiesThumbnail"
import { LogoAlignThumbnail } from "@/features/blog/components/LogoAlignThumbnail"
import { MailTemplateThumbnail } from "@/features/blog/components/MailTemplateThumbnail"
import { NewTabThumbnail } from "@/features/blog/components/NewTabThumbnail"
import { NextTurboThumbnail } from "@/features/blog/components/NextTurboThumbnail"
import { NpmPackageThumbnail } from "@/features/blog/components/NpmPackageThumbnail"
import { ObjectViewBoxThumbnail } from "@/features/blog/components/ObjectViewBoxThumbnail"
import { OptimisticHeartThumbnail } from "@/features/blog/components/OptimisticHeartThumbnail"
import { PasswordEyeThumbnail } from "@/features/blog/components/PasswordEyeThumbnail"
import { PhotopeaThumbnail } from "@/features/blog/components/PhotopeaThumbnail"
import { ReadingTimeThumbnail } from "@/features/blog/components/ReadingTimeThumbnail"
import { SelectorSpeedThumbnail } from "@/features/blog/components/SelectorSpeedThumbnail"
import { ShadcnThumbnail } from "@/features/blog/components/ShadcnThumbnail"
import { SrcsetThumbnail } from "@/features/blog/components/SrcsetThumbnail"
import { StickyBarThumbnail } from "@/features/blog/components/StickyBarThumbnail"
import { StyledComponentsThumbnail } from "@/features/blog/components/StyledComponentsThumbnail"
import { TabTitleThumbnail } from "@/features/blog/components/TabTitleThumbnail"
import { TailwindV4Thumbnail } from "@/features/blog/components/TailwindV4Thumbnail"
import { TurkuazThumbnail } from "@/features/blog/components/TurkuazThumbnail"
import { VirtualListThumbnail } from "@/features/blog/components/VirtualListThumbnail"
import type { ArchiveSlug } from "@/features/blog/constants/archive-slugs.constants"

/** The drawings of the older posts. Import it only dynamically: `ArchiveThumbnail` loads it near the screen. */
export const ARCHIVE_THUMBNAILS: Record<ArchiveSlug, ReactNode> = {
  "2026da-hayatimiza-girecek-yeni-css-ozellikleri": <CornerShapeThumbnail />,
  "nextjs-16-turbopack-cache-components-ve-yeni-mimari-donemi": <NextTurboThumbnail />,
  "react-parola-inputlari-icin-goster-gizle-hooku": <PasswordEyeThumbnail />,
  "react-hook-form-icin-akilli-mask-ve-dogrulama": <InputMaskThumbnail />,
  "css-attr-icin-yeni-yetkinlikler": <CssAttrThumbnail />,
  "tailwind-css-v4": <TailwindV4Thumbnail />,
  "2025-yilinda-frontend-developer-olmak": <FrontendStackThumbnail />,
  "react-virtualization-buyuk-verilerin-ekranda-verimli-gosterimi": <VirtualListThumbnail />,
  "react-19-ile-gelen-yenilik-use-optimistic-hook-kullanimi": <OptimisticHeartThumbnail />,
  "frontendin-parlayan-yildizi-shadcn-ui-ile-tanisin": <ShadcnThumbnail />,
  "2022-css-istatistikleri": <CssStatsThumbnail />,
  "grid-template-areas-ile-layout-olusturmak": <GridAreasThumbnail />,
  "css-object-view-box": <ObjectViewBoxThumbnail />,
  "styled-component-ile-dinamik-css-yazmak": <StyledComponentsThumbnail />,
  "css-container-sorgulari": <ContainerQueryThumbnail />,
  "javascript-selectorlerinin-calisma-hizlari": <SelectorSpeedThumbnail />,
  "csste-min-max-ve-clamp-fonksiyonlari": <ClampThumbnail />,
  "renk-kontrastini-hesaplama": <ColorContrastThumbnail />,
  "css-mantiksal-ozellikler": <LogicalPropertiesThumbnail />,
  "react-componentini-npm-paketi-yapmak": <NpmPackageThumbnail />,
  "mjml-ile-responsive-mail-template": <MailTemplateThumbnail />,
  "linkleri-yeni-sekmede-acmak": <NewTabThumbnail />,
  "focus-ve-focus-within-farki": <FocusWithinThumbnail />,
  "google-fontlari-daha-hizli-yuklemek": <FastFontsThumbnail />,
  "resimlerde-srcset-kullanimi": <SrcsetThumbnail />,
  "logolari-css-ile-hizalama": <LogoAlignThumbnail />,
  "jsx-nedir": <JsxThumbnail />,
  "bind-fonksiyonu": <BindThumbnail />,
  "resimleri-gorunurse-yuklemek": <LazyImageThumbnail />,
  "gitstats-v2-github-api": <GitStatsApiThumbnail />,
  gitstats: <GitStatsThumbnail />,
  "devtools-ile-javascript-debug": <DebuggerThumbnail />,
  "photopea-com": <PhotopeaThumbnail />,
  "jquery-ile-css-important": <JqueryImportantThumbnail />,
  "position-sticky": <StickyBarThumbnail />,
  "change-title": <TabTitleThumbnail />,
  "box-shadowa-guclu-alternatif-drop-shadow": <DropShadowThumbnail />,
  "css-framework-anket-sonuclari": <FrameworkPollThumbnail />,
  "reading-time-paketi": <ReadingTimeThumbnail />,
  "turkuaz-css": <TurkuazThumbnail />
}
