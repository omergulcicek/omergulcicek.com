import type { ReactNode } from "react"

import { NoteAiChatThumbnail } from "@/features/blog/components/NoteAiChatThumbnail"
import { NoteApexThumbnail } from "@/features/blog/components/NoteApexThumbnail"
import { NoteBalloonThumbnail } from "@/features/blog/components/NoteBalloonThumbnail"
import { NoteBarbellThumbnail } from "@/features/blog/components/NoteBarbellThumbnail"
import { NoteBlitzThumbnail } from "@/features/blog/components/NoteBlitzThumbnail"
import { NoteBriefcaseThumbnail } from "@/features/blog/components/NoteBriefcaseThumbnail"
import { NoteBusinessCardThumbnail } from "@/features/blog/components/NoteBusinessCardThumbnail"
import { NoteCalendarDevicesThumbnail } from "@/features/blog/components/NoteCalendarDevicesThumbnail"
import { NoteCalendarEventsThumbnail } from "@/features/blog/components/NoteCalendarEventsThumbnail"
import { NoteCalendarSubscribeThumbnail } from "@/features/blog/components/NoteCalendarSubscribeThumbnail"
import { NoteCinemaSeatsThumbnail } from "@/features/blog/components/NoteCinemaSeatsThumbnail"
import { NoteCircuitBulbThumbnail } from "@/features/blog/components/NoteCircuitBulbThumbnail"
import { NoteCodeRatingThumbnail } from "@/features/blog/components/NoteCodeRatingThumbnail"
import { NoteEnigmaThumbnail } from "@/features/blog/components/NoteEnigmaThumbnail"
import { NoteEyeChartThumbnail } from "@/features/blog/components/NoteEyeChartThumbnail"
import { NoteFlagsThumbnail } from "@/features/blog/components/NoteFlagsThumbnail"
import { NoteFootyThumbnail } from "@/features/blog/components/NoteFootyThumbnail"
import { NoteGhostThumbnail } from "@/features/blog/components/NoteGhostThumbnail"
import { NoteInnerVoiceThumbnail } from "@/features/blog/components/NoteInnerVoiceThumbnail"
import { NoteMacbookThumbnail } from "@/features/blog/components/NoteMacbookThumbnail"
import { NoteMapPinThumbnail } from "@/features/blog/components/NoteMapPinThumbnail"
import { NoteQueenTvThumbnail } from "@/features/blog/components/NoteQueenTvThumbnail"
import { NoteRamadanThumbnail } from "@/features/blog/components/NoteRamadanThumbnail"
import { NoteSailboatThumbnail } from "@/features/blog/components/NoteSailboatThumbnail"
import { NoteScreenLightThumbnail } from "@/features/blog/components/NoteScreenLightThumbnail"
import { NoteSeeThumbnail } from "@/features/blog/components/NoteSeeThumbnail"
import { NoteSultanThumbnail } from "@/features/blog/components/NoteSultanThumbnail"
import { NoteToriiThumbnail } from "@/features/blog/components/NoteToriiThumbnail"
import { NoteTurkeyYearThumbnail } from "@/features/blog/components/NoteTurkeyYearThumbnail"
import { NoteYearReviewThumbnail } from "@/features/blog/components/NoteYearReviewThumbnail"

/** The drawing of each note by slug. Notes only exist in Turkish, so each has one slug. */
export const NOTE_THUMBNAILS: Partial<Record<string, ReactNode>> = {
  "takvim-projemi-kullanan-tanimadigim-insanlar": <NoteCalendarDevicesThumbnail />,
  "yapay-zekalar-arkamdan-ne-konusuyor": <NoteAiChatThumbnail />,
  "turkiye-israil-savasi-buyuk-hesaplasma": <NoteFlagsThumbnail />,
  "satranc-blitz-deneyimim": <NoteBlitzThumbnail />,
  apex: <NoteApexThumbnail />,
  "footy-futbol-bilgini-sahaya-yansit": <NoteFootyThumbnail />,
  "ilgi-alanlarinizi-tek-tikla-takviminize-ekleyin": <NoteCalendarEventsThumbnail />,
  "medya-kusatmasi-ve-ruhsuz-egitim-manevi-bosluktaki-zombi-nesil": <NoteScreenLightThumbnail />,
  "dijital-bir-hayalet-gunlugu": <NoteGhostThumbnail />,
  "gelenekten-gelecege-ramazan-adabi-ve-teknik-hedefler": <NoteRamadanThumbnail />,
  see: <NoteSeeThumbnail />,
  "yan-yana": <NoteCinemaSeatsThumbnail />,
  "google-maps-kisisel-listelerim": <NoteMapPinThumbnail />,
  "kaliteli-yazilimci-nasil-olunur": <NoteCodeRatingThumbnail />,
  "fatih-sultan-mehmed-dogunun-ve-batinin-efendisi": <NoteSultanThumbnail />,
  "takvim-abonelikleri-zamani-zenginlestirin": <NoteCalendarSubscribeThumbnail />,
  "gunumuz-turkiyesi-2025": <NoteTurkeyYearThumbnail year={2025} />,
  "nevsehir-tatili": <NoteBalloonThumbnail />,
  "izmir-marmaris-oludeniz-tatili": <NoteSailboatThumbnail />,
  "cep-herkulu-naim-suleymanoglu": <NoteBarbellThumbnail />,
  "miyop-lazer-goz-ameliyati": <NoteEyeChartThumbnail />,
  "macbook-pro-m1-deneyimlerim": <NoteMacbookThumbnail />,
  japonizm: <NoteToriiThumbnail />,
  "the-queens-gambit": <NoteQueenTvThumbnail />,
  "gunumuz-turkiyesi-2019": <NoteTurkeyYearThumbnail year={2019} />,
  "the-imitation-game": <NoteEnigmaThumbnail />,
  "walter-isaacson-gelecegi-kesfedenler": <NoteCircuitBulbThumbnail />,
  "is-bulmak": <NoteBriefcaseThumbnail />,
  "sait-kosk-hemdem": <NoteInnerVoiceThumbnail />,
  "kartvizit-tasarimim": <NoteBusinessCardThumbnail />,
  // The yearly series shares one drawing: a review shows a checked list, goals show a target.
  "2026-degerlendirmesi": <NoteYearReviewThumbnail review={2026} goals={2027} />,
  "2025ten-2026ya-degerlendirme-ve-hedefler": (
    <NoteYearReviewThumbnail review={2025} goals={2026} />
  ),
  "2025-hedeflerim": <NoteYearReviewThumbnail goals={2025} />,
  "2024-degerlendirmesi": <NoteYearReviewThumbnail review={2024} />,
  "2022-degerlendirmesi": <NoteYearReviewThumbnail review={2022} />,
  "2022-hedeflerim": <NoteYearReviewThumbnail goals={2022} />,
  "2021-degerlendirmesi": <NoteYearReviewThumbnail review={2021} />,
  "2021-hedeflerim": <NoteYearReviewThumbnail goals={2021} />,
  "2020-degerlendirmesi": <NoteYearReviewThumbnail review={2020} />,
  "2019-degerlendirmesi": <NoteYearReviewThumbnail review={2019} />,
  "2018-yili-hedeflerim": <NoteYearReviewThumbnail goals={2018} />
}
