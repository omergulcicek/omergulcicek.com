import bronzeEn from "@/assets/gitscout-bronze-en.webp"
import bronzeTr from "@/assets/gitscout-bronze-tr.webp"
import goldEn from "@/assets/gitscout-gold-en.webp"
import goldTr from "@/assets/gitscout-gold-tr.webp"
import photo from "@/assets/gitscout-photo.webp"
import silverEn from "@/assets/gitscout-silver-en.webp"
import silverTr from "@/assets/gitscout-silver-tr.webp"

import {
  CARD_VIEW_BOX,
  MASCOT,
  TIER_COLORS
} from "@/features/projects/constants/gitscout-card.constants"
import type { CardTier } from "@/features/projects/helpers/gitscout-timeline"
import { getLocale } from "@/paraglide/runtime.js"
import type { Locale } from "@/paraglide/runtime.js"

/**
 * The owner's 2027 card in each tier, drawn by Gitscout's own card renderer. The photo, the numbers and the
 * skyline are left out: the first is the same in every tier, and the others move.
 */
const FACES: Record<Locale, Record<CardTier, string>> = {
  tr: { bronze: bronzeTr, silver: silverTr, gold: goldTr },
  en: { bronze: bronzeEn, silver: silverEn, gold: goldEn }
}

const TIERS: readonly CardTier[] = ["bronze", "silver", "gold"]
const DIGITS = [0, 1]
const STATS = [0, 1, 2, 3, 4, 5]
/** Strokes of these widths add up to the soft shadow on the photo. */
const SHADOW = [9, 6, 3]

/** The parts lie on the card's own 320 × 480 grid. `useGitscoutScene` moves the card, its year and its numbers. */
export function GitscoutCard() {
  const faces = FACES[getLocale()]

  return (
    <div data-part="card" className="gitscout-card">
      <img src={photo} alt="" width={460} height={460} className="gitscout-card-photo" />
      <div className="gitscout-card-art">
        <svg viewBox={CARD_VIEW_BOX} fill="none" stroke="#000" strokeOpacity={0.12}>
          {SHADOW.map((width) => (
            <path key={width} data-part="relief" strokeWidth={width} />
          ))}
        </svg>
        {TIERS.map((tier) => (
          <div key={tier} data-part={tier}>
            <img src={faces[tier]} alt="" width={680} height={1000} />
            <svg viewBox={CARD_VIEW_BOX} fill={TIER_COLORS[tier].edge}>
              <path data-part="ground" fill={TIER_COLORS[tier].ground} />
              <path data-part="edges" />
              <g data-part="mascot">
                <path d={MASCOT.halo} />
                <path d={MASCOT.body} fill={TIER_COLORS[tier].ink} />
              </g>
            </svg>
          </div>
        ))}
        <svg viewBox={CARD_VIEW_BOX} data-part="numbers">
          {DIGITS.map((digit) => (
            <path
              key={digit}
              data-part="rating"
              transform={`translate(${12 + digit * 23.67} 42.9) scale(0.44)`}
            />
          ))}
          {STATS.map((stat) =>
            DIGITS.map((digit) => (
              <path
                key={`${stat}-${digit}`}
                data-part="stat"
                transform={`translate(${22 + stat * 50.16 + digit * 12.14} 402) scale(0.21)`}
              />
            ))
          )}
        </svg>
        <span className="gitscout-card-light">
          <span data-part="wipe" className="gitscout-card-wipe" />
          <span data-part="sheen" className="gitscout-card-sheen" />
        </span>
      </div>
    </div>
  )
}
