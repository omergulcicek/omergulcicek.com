import akinonLogo from "@/assets/company-akinon.webp"
import fibabankaLogo from "@/assets/company-fibabanka.webp"
import gitscoutLogo from "@/assets/company-gitscout.webp"
import gordionLogo from "@/assets/company-gordion.webp"
import hangikrediLogo from "@/assets/company-hangikredi.webp"
import kodluyoruzLogo from "@/assets/company-kodluyoruz.webp"
import machinariumLogo from "@/assets/company-machinarium.webp"
import turkcellLogo from "@/assets/company-turkcell.webp"
import virastackLogo from "@/assets/company-virastack.webp"
import ziraatLogo from "@/assets/company-ziraat.webp"

import type { Experience } from "@/features/experiences/types/experience.types"
import * as m from "@/paraglide/messages.js"

/** Newest first, by end date. A function, so the text follows the current locale. */
export const getExperiences = (): Experience[] => [
  {
    id: "open-source",
    company: m.experiences_open_source(),
    brands: [
      { name: "ViraStack", href: "https://virastack.com" },
      { name: "Gitscout", href: "https://gitscout.io" }
    ],
    logos: [virastackLogo, gitscoutLogo],
    color: "oklch(0.66 0.11 180)",
    role: m.experiences_role_creator(),
    startDate: "2025-12",
    endDate: null,
    since: m.experiences_open_source_since(),
    summary: m.experiences_open_source_summary()
  },
  {
    id: "machinarium",
    company: "Machinarium",
    href: "https://www.machinarium.co",
    logos: [machinariumLogo],
    color: "oklch(0.78 0.13 122)",
    role: m.experiences_role_team_lead(),
    startDate: "2025-08",
    endDate: "2025-11",
    summary: m.experiences_machinarium_summary()
  },
  {
    id: "alisgidis",
    company: "Fibabanka",
    href: "https://www.fibabanka.com.tr",
    brands: [{ name: "Alışgidiş" }],
    logos: [fibabankaLogo],
    color: "oklch(0.52 0.14 255)",
    role: m.experiences_role_team_lead(),
    startDate: "2024-03",
    endDate: "2025-07",
    summary: m.experiences_alisgidis_summary()
  },
  {
    id: "gordion",
    company: "Gordion",
    href: "https://www.gordionteknoloji.com",
    brands: [{ name: "Jolly" }],
    logos: [gordionLogo],
    color: "oklch(0.55 0.18 25)",
    role: m.experiences_role_senior_engineer(),
    startDate: "2022-01",
    endDate: "2024-02",
    summary: m.experiences_gordion_summary()
  },
  {
    id: "hangikredi",
    company: "HangiKredi",
    href: "https://www.hangikredi.com",
    logos: [hangikrediLogo],
    color: "oklch(0.5 0.15 275)",
    role: m.experiences_role_engineer(),
    startDate: "2020-09",
    endDate: "2021-12",
    summary: m.experiences_hangikredi_summary()
  },
  {
    id: "kodluyoruz",
    company: "Kodluyoruz",
    href: "https://www.kodluyoruz.org",
    logos: [kodluyoruzLogo],
    color: "oklch(0.7 0.15 55)",
    role: m.experiences_role_instructor(),
    startDate: "2020-12",
    endDate: "2021-02"
  },
  {
    id: "akinon",
    company: "Akinon",
    href: "https://akinon.com",
    logos: [akinonLogo],
    color: "oklch(0.52 0.17 22)",
    role: m.experiences_role_engineer(),
    startDate: "2019-06",
    endDate: "2020-08"
  },
  {
    id: "turkcell",
    company: "Turkcell",
    href: "https://www.turkcell.com.tr",
    logos: [turkcellLogo],
    color: "oklch(0.8 0.15 88)",
    role: m.experiences_role_engineer(),
    startDate: "2018-07",
    endDate: "2019-05"
  },
  {
    id: "ziraat",
    company: "Ziraat Teknoloji",
    href: "https://www.ziraatteknoloji.com",
    logos: [ziraatLogo],
    color: "oklch(0.5 0.17 28)",
    role: m.experiences_role_engineer(),
    startDate: "2017-09",
    endDate: "2018-06"
  }
]
