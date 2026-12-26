import { ArchiveCover } from "@/features/projects/components/ArchiveCover"
import { ReactRouterIcon } from "@/features/projects/icons/react-router"

const RED = "#f44250"
const INK = "#3a2529"
const SOFT = "#dccfd1"
const PAGE_WIDTH = 136
const ADDRESS_HEIGHT = 14

/** The first page comes back at the end, so the strip can stop on a copy of its start. */
const ADDRESSES = ["/blog", "/about", "/blog"]

function BlogPage() {
  return (
    <>
      <rect x="12" y="10" width="46" height="7" rx="3.5" fill={INK} />
      {[12, 51, 90].map((x) => (
        <g key={x}>
          <rect x={x} y="25" width="34" height="22" rx="4" fill={x === 12 ? RED : SOFT} />
          <path d={`M${x + 2} 54h22`} stroke={SOFT} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
    </>
  )
}

function AboutPage() {
  return (
    <>
      <circle cx="34" cy="33" r="17" fill={RED} />
      <circle cx="34" cy="28" r="6" fill="#fff" />
      <path d="M23.5 42.5a10.5 8 0 0 1 21 0a17 17 0 0 1-21 0z" fill="#fff" />
      <rect x="64" y="18" width="42" height="7" rx="3.5" fill={INK} />
      <path d="M66 35h54M66 45h40" stroke={SOFT} strokeWidth="4" strokeLinecap="round" />
    </>
  )
}

/** A browser window with React Router's logo. The address changes, and the page follows it. */
export function ReactRouterCover() {
  return (
    <ArchiveCover tint={RED}>
      <path d="M60 30h120q8 0 8 8v90h-136v-90q0-8 8-8z" fill="#fff" />
      <path d="M60 30h120q8 0 8 8v14h-136v-14q0-8 8-8z" fill="#f0e6e7" />
      <rect x="55" y="32.5" width="21" height="17" rx="5" fill={INK} />
      <ReactRouterIcon x="58" y="36" width="15" height="10" />
      <rect x="80" y="34" width="102" height={ADDRESS_HEIGHT} rx="7" fill="#fff" />
      <svg x="80" y="34" width="102" height={ADDRESS_HEIGHT}>
        <g className="archive-address">
          {ADDRESSES.map((address, index) => (
            <text
              key={index}
              x="8"
              y={index * ADDRESS_HEIGHT + 10.5}
              className="font-mono"
              fontSize="10"
              fontWeight="600"
              fill={INK}
            >
              {address}
            </text>
          ))}
        </g>
      </svg>
      <svg x="52" y="52" width={PAGE_WIDTH} height="68">
        <g className="archive-page">
          <BlogPage />
          <g transform={`translate(${PAGE_WIDTH})`}>
            <AboutPage />
          </g>
          <g transform={`translate(${PAGE_WIDTH * 2})`}>
            <BlogPage />
          </g>
        </g>
      </svg>
    </ArchiveCover>
  )
}
