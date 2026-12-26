import childhood from "@/assets/milestone-childhood.webp"
import graduation from "@/assets/milestone-graduation.webp"
import military from "@/assets/milestone-military.webp"
import ziraat from "@/assets/milestone-ziraat.webp"

import { BlackboardDrawing } from "@/features/milestones/components/BlackboardDrawing"
import { ForestDrawing } from "@/features/milestones/components/ForestDrawing"
import { LessonBookDrawing } from "@/features/milestones/components/LessonBookDrawing"
import { TurkuazButtonDrawing } from "@/features/milestones/components/TurkuazButtonDrawing"
import type { Milestone } from "@/features/milestones/types/milestone.types"
import * as m from "@/paraglide/messages.js"

/** Oldest first, so the story moves on as the page scrolls. A function, so the text follows the locale. */
export const getMilestones = (): Milestone[] => [
  {
    id: "birth",
    year: 1993,
    title: m.journey_birth_title(),
    visual: {
      photo: {
        src: childhood,
        alt: m.journey_birth_photo_alt(),
        width: 652,
        height: 488,
        shape: "landscape"
      }
    }
  },
  {
    id: "university",
    year: 2012,
    title: m.journey_university_title(),
    description: m.journey_university_description(),
    visual: {
      photo: {
        src: graduation,
        alt: m.journey_university_photo_alt(),
        width: 652,
        height: 490,
        shape: "landscape"
      }
    }
  },
  {
    id: "turkuaz",
    year: 2016,
    title: m.journey_turkuaz_title(),
    href: "https://turkuazcss.com",
    visual: { drawing: TurkuazButtonDrawing }
  },
  {
    id: "ziraat",
    year: 2017,
    title: m.journey_ziraat_title(),
    visual: {
      photo: {
        src: ziraat,
        alt: m.journey_ziraat_photo_alt(),
        width: 652,
        height: 868,
        shape: "portrait",
        position: "center 40%"
      }
    }
  },
  {
    id: "military",
    year: 2019,
    title: m.journey_military_title(),
    description: m.journey_military_description(),
    visual: {
      photo: {
        src: military,
        alt: m.journey_military_photo_alt(),
        width: 576,
        height: 1024,
        shape: "portrait",
        position: "center 25%"
      }
    }
  },
  {
    id: "kodluyoruz",
    year: 2020,
    title: m.journey_kodluyoruz_title(),
    visual: { drawing: BlackboardDrawing }
  },
  {
    id: "sakarya",
    year: 2025,
    title: m.journey_sakarya_title(),
    description: m.journey_sakarya_description(),
    visual: { drawing: ForestDrawing }
  },
  {
    id: "virastack",
    year: 2025,
    title: m.journey_virastack_title(),
    description: m.journey_virastack_description(),
    href: "https://virastack.com",
    visual: { drawing: LessonBookDrawing }
  }
]
