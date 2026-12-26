import type { ReactNode } from "react"

import { AccessibilityBadgeThumbnail } from "@/features/blog/components/AccessibilityBadgeThumbnail"
import { ArchiveThumbnail } from "@/features/blog/components/ArchiveThumbnail"
import { BarrelFileThumbnail } from "@/features/blog/components/BarrelFileThumbnail"
import { BrokenRobotThumbnail } from "@/features/blog/components/BrokenRobotThumbnail"
import { ButtonHierarchyThumbnail } from "@/features/blog/components/ButtonHierarchyThumbnail"
import { CanonicalThumbnail } from "@/features/blog/components/CanonicalThumbnail"
import { ClaudeCodeMeasureThumbnail } from "@/features/blog/components/ClaudeCodeMeasureThumbnail"
import { CursorExtensionsThumbnail } from "@/features/blog/components/CursorExtensionsThumbnail"
import { EcosystemThumbnail } from "@/features/blog/components/EcosystemThumbnail"
import { FeatureFolderThumbnail } from "@/features/blog/components/FeatureFolderThumbnail"
import { FivePanelsThumbnail } from "@/features/blog/components/FivePanelsThumbnail"
import { FoundationThumbnail } from "@/features/blog/components/FoundationThumbnail"
import { FrontendBatteryThumbnail } from "@/features/blog/components/FrontendBatteryThumbnail"
import { GoogleFontsThumbnail } from "@/features/blog/components/GoogleFontsThumbnail"
import { HeadScriptsBugThumbnail } from "@/features/blog/components/HeadScriptsBugThumbnail"
import { LlmsTxtThumbnail } from "@/features/blog/components/LlmsTxtThumbnail"
import { ReactAiStackThumbnail } from "@/features/blog/components/ReactAiStackThumbnail"
import { ReactDoctorThumbnail } from "@/features/blog/components/ReactDoctorThumbnail"
import { RouterQueryThumbnail } from "@/features/blog/components/RouterQueryThumbnail"
import { SiteAuditThumbnail } from "@/features/blog/components/SiteAuditThumbnail"
import { SiteVersionThumbnail } from "@/features/blog/components/SiteVersionThumbnail"
import { SkillThumbnail } from "@/features/blog/components/SkillThumbnail"
import { StartVsNextThumbnail } from "@/features/blog/components/StartVsNextThumbnail"
import { UiSdkThumbnail } from "@/features/blog/components/UiSdkThumbnail"
import { ViraStackAcademyThumbnail } from "@/features/blog/components/ViraStackAcademyThumbnail"
import { ViraStackAddressThumbnail } from "@/features/blog/components/ViraStackAddressThumbnail"
import { ViraStackAiThumbnail } from "@/features/blog/components/ViraStackAiThumbnail"
import { ViraStackMaskThumbnail } from "@/features/blog/components/ViraStackMaskThumbnail"
import { ViraStackPasswordThumbnail } from "@/features/blog/components/ViraStackPasswordThumbnail"
import { ViraStackStartThumbnail } from "@/features/blog/components/ViraStackStartThumbnail"
import { ZustandContextThumbnail } from "@/features/blog/components/ZustandContextThumbnail"
import { ARCHIVE_SLUGS } from "@/features/blog/constants/archive-slugs.constants"
import { HOME_THUMBNAILS } from "@/features/blog/constants/home-thumbnails.constants"

/** The drawing of each post by slug. Both languages of a post point to the same one. */
export const POST_THUMBNAILS: Partial<Record<string, ReactNode>> = {
  ...HOME_THUMBNAILS,
  ...Object.fromEntries(ARCHIVE_SLUGS.map((slug) => [slug, <ArchiveThumbnail slug={slug} />])),
  "react-doctor-bulgulari": <ReactDoctorThumbnail />,
  "react-doctor-findings-are-hypotheses": <ReactDoctorThumbnail />,
  "skill-ne-zaman-yazilir": <SkillThumbnail />,
  "when-to-write-an-agent-skill": <SkillThumbnail />,
  "ui-sdk-nedir": <UiSdkThumbnail />,
  "what-is-ui-sdk": <UiSdkThumbnail />,
  "once-cikti-mi-once-temel-mi": <FoundationThumbnail />,
  "ship-first-or-build-foundations-first": <FoundationThumbnail />,
  "buton-hiyerarsisi": <ButtonHierarchyThumbnail />,
  "button-hierarchy-design-systems": <ButtonHierarchyThumbnail />,
  "daginik-arayuzden-tasarim-sistemine": <FivePanelsThumbnail />,
  "from-scattered-ui-to-design-system": <FivePanelsThumbnail />,
  "kisisel-site-v11": <SiteVersionThumbnail version={11} />,
  "personal-site-v11": <SiteVersionThumbnail version={11} />,
  "virastack-address": <ViraStackAddressThumbnail />,
  "claude-code-calisma-seklimi-olctum": <ClaudeCodeMeasureThumbnail />,
  "google-fonts-turkce-karakterler": <GoogleFontsThumbnail />,
  "barrel-file": <BarrelFileThumbnail />,
  "erisilebilirlik-genelgesi-wcag-2-2": <AccessibilityBadgeThumbnail />,
  "kisisel-site-denetimi": <SiteAuditThumbnail />,
  "canonical-ve-yonlendirme": <CanonicalThumbnail />,
  "virastack-academy": <ViraStackAcademyThumbnail />,
  "virastack-academy-free-frontend-guides": <ViraStackAcademyThumbnail />,
  "virastack-password": <ViraStackPasswordThumbnail />,
  "virastack-password-accessible-password-hook": <ViraStackPasswordThumbnail />,
  "virastack-mask": <ViraStackMaskThumbnail />,
  "virastack-mask-react-hook-form-input-masks": <ViraStackMaskThumbnail />,
  "virastack-start": <ViraStackStartThumbnail />,
  "virastack-start-nextjs-tanstack-start-cli": <ViraStackStartThumbnail />,
  "tanstack-start-vs-nextjs": <StartVsNextThumbnail />,
  "feature-driven-proje-yapisi": <FeatureFolderThumbnail />,
  "zustand-ve-react-context": <ZustandContextThumbnail />,
  "tanstack-router-ve-query-birlikte-kullanmak": <RouterQueryThumbnail />,
  "nextjsten-tanstack-ve-supabasee-gecis": <SiteVersionThumbnail version={10} />,
  "virastack-ai": <ViraStackAiThumbnail />,
  "virastack-ai-architecture-rules-for-agents": <ViraStackAiThumbnail />,
  "frontend-ekosistemi-insa-etmek": <EcosystemThumbnail />,
  "building-a-frontend-ecosystem": <EcosystemThumbnail />,
  "makineler-icin-dokumantasyon-llms-txt": <LlmsTxtThumbnail />,
  "documentation-for-machines-llms-txt": <LlmsTxtThumbnail />,
  "tanstack-start-injected-head-scripts-hatasi-cozumu": <HeadScriptsBugThumbnail />,
  "tanstack-start-resolving-the-tanstack-start-injected-head-scripts-error": (
    <HeadScriptsBugThumbnail />
  ),
  "2026-icin-react-ve-yapay-zeka-stacki": <ReactAiStackThumbnail />,
  "yapay-zeka-caginda-frontend-bitti-mi": <FrontendBatteryThumbnail />,
  "yapay-zekanin-sorunlari": <BrokenRobotThumbnail />,
  "frontend-calisma-ortamim-cursor-eklentiler": <CursorExtensionsThumbnail />,
  "nextjs-15-ile-tasarim-ve-mimari-yenilemesi": <SiteVersionThumbnail version={9} />,
  "nextjs-ve-shadcn-ui-ile-site-yenilemesi": <SiteVersionThumbnail version={8} />,
  "gatsbyden-nextjse-gecis": <SiteVersionThumbnail version={7} />
}
