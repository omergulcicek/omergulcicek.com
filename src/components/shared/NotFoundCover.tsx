import type { ReactNode } from "react"

const PAGE = { width: 108, height: 144, gap: 18, top: 40 }

/** The third place on the row belongs to the page that is not there. */
const MISSING = 2

const getPageX = (place: number) => 30 + place * (PAGE.width + PAGE.gap)

/** Small drawings of the site's pages in a row. The one that was asked for slips out, once. */
export function NotFoundCover() {
  return (
    <div
      aria-hidden
      className="not-found-cover relative h-44 overflow-hidden rounded-xl select-none after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:ring-1 after:ring-foreground/10 after:ring-inset sm:h-56"
    >
      <svg viewBox="0 0 672 224" preserveAspectRatio="xMidYMid slice" className="size-full">
        <Page place={0} id="home">
          <circle cx="17" cy="19" r="6" className="blue" />
          <path d="M12 34H52M12 42H82M12 49H68" className="line" />
          <rect x="12" y="62" width="84" height="38" rx="4" className="green" />
          <rect x="12" y="106" width="39" height="26" rx="4" className="teal" />
          <rect x="57" y="106" width="39" height="26" rx="4" className="paper" />
        </Page>
        <Page place={1} id="projects">
          <path d="M12 18H46M12 27H78" className="line" />
          <rect x="12" y="40" width="39" height="28" rx="4" className="teal" />
          <rect x="57" y="40" width="39" height="28" rx="4" className="gold" />
          <rect x="12" y="74" width="39" height="28" rx="4" className="paper" />
          <rect x="57" y="74" width="39" height="28" rx="4" className="blue" />
          <rect x="12" y="108" width="39" height="24" rx="4" className="pink" />
          <rect x="57" y="108" width="39" height="24" rx="4" className="green" />
        </Page>

        <g transform={`translate(${getPageX(MISSING)} ${PAGE.top})`}>
          <rect width={PAGE.width} height={PAGE.height} rx="8" className="gap" />
          <text x={PAGE.width / 2} y={PAGE.height / 2} className="code">
            404
          </text>
        </g>

        <Page place={3} id="blog">
          <path d="M12 18H40M12 27H82" className="line" />
          {["pink", "blue", "gold", "teal", "green"].map((color, row) => (
            <g key={color} transform={`translate(12 ${40 + row * 19})`}>
              <rect width="13" height="13" rx="3" className={color} />
              <path d={`M20 4H${[74, 62, 80, 56, 70][row]}`} className="line" />
              <path d={`M20 10H${[52, 48, 58, 44, 50][row]}`} className="line faint" />
            </g>
          ))}
        </Page>
        <Page place={4} id="about">
          <path d="M12 18H50M12 32H56M12 40H60M12 48H52M12 56H58" className="line" />
          <rect x="68" y="30" width="28" height="28" rx="4" className="green" />
          <circle cx="82" cy="41.5" r="5" className="paper" />
          <path d="M72.5 58C72.5 42 91.5 42 91.5 58Z" className="paper" />
          <path
            d="M12 82H40M12 91H92M12 99H84M12 114H34M12 123H88M12 131H70"
            className="line faint"
          />
        </Page>

        <Page place={MISSING} id="missing">
          <path d="M12 18H46M12 27H78" className="line" />
          <rect x="12" y="40" width="84" height="44" rx="4" className="blank" />
          <path d="M12 98H92M12 107H80M12 116H86M12 125H60" className="line faint" />
        </Page>
      </svg>
    </div>
  )
}

function Page({ place, id, children }: { place: number; id: string; children: ReactNode }) {
  return (
    <g transform={`translate(${getPageX(place)} ${PAGE.top})`}>
      <g className="page" data-page={id}>
        <rect width={PAGE.width} height={PAGE.height} rx="8" className="sheet" />
        {children}
      </g>
    </g>
  )
}
