import bronzeEn from "@/assets/gitscout-bronze-en.webp"
import bronzeTr from "@/assets/gitscout-bronze-tr.webp"
import goldEn from "@/assets/gitscout-gold-en.webp"
import goldTr from "@/assets/gitscout-gold-tr.webp"
import silverEn from "@/assets/gitscout-silver-en.webp"
import silverTr from "@/assets/gitscout-silver-tr.webp"

import { getLocale } from "@/paraglide/runtime.js"
import type { Locale } from "@/paraglide/runtime.js"

/** The owner's card in each tier, drawn by Gitscout's own card renderer with the numbers left out. */
const FACES: Record<Locale, { bronze: string; silver: string; gold: string }> = {
  tr: { bronze: bronzeTr, silver: silverTr, gold: goldTr },
  en: { bronze: bronzeEn, silver: silverEn, gold: goldEn }
}

const IMAGE = { alt: "", width: 480, height: 720 }
const DIGITS = [0, 1]
const STATS = [0, 1, 2, 3, 4, 5]

/** The numbers sit on the card's own 320 × 480 grid. `useGitscoutScene` moves the card and counts them up. */
export function GitscoutCard() {
  const faces = FACES[getLocale()]

  return (
    <div data-part="card" className="gitscout-card">
      <div className="gitscout-card-front">
        <img src={faces.bronze} {...IMAGE} />
        <img src={faces.silver} {...IMAGE} data-part="silver" />
        <img src={faces.gold} {...IMAGE} data-part="gold" />
        <svg viewBox="0 0 320 480">
          {DIGITS.map((digit) => (
            <path
              key={digit}
              data-part="rating"
              transform={`translate(${28 + digit * 34} 24.3) scale(0.6)`}
            />
          ))}
          {STATS.map((stat) =>
            DIGITS.map((digit) => (
              <path
                key={`${stat}-${digit}`}
                data-part="stat"
                transform={`translate(${28 + stat * 48.24 + digit * 11.4} 393.5) scale(0.19)`}
              />
            ))
          )}
        </svg>
        <span data-part="wipe" className="gitscout-card-wipe" />
        <span data-part="sheen" className="gitscout-card-sheen" />
      </div>
    </div>
  )
}
