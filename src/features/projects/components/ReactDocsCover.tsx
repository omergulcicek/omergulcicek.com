import { ReactIcon } from "@/components/shared/icons/react"
import { ArchiveCover } from "@/features/projects/components/ArchiveCover"

const CYAN = "#58c4dc"

/** The branch that updates comes last. */
const EDGES = [
  { d: "M112 52Q108 62 84 64V72", isUpdated: false },
  { d: "M84 82V88H62V96", isUpdated: false },
  { d: "M84 82V88H106V96", isUpdated: false },
  { d: "M156 82V88H134V96", isUpdated: false },
  { d: "M128 52Q132 62 156 64V72", isUpdated: true },
  { d: "M156 82V88H178V96", isUpdated: true }
]

/** A tree of components under React's logo. A change reaches one branch, and the rest stays as it is. */
export function ReactDocsCover() {
  return (
    <ArchiveCover tint="#149eca">
      {EDGES.map(({ d, isUpdated }) => (
        <path key={d} d={d} stroke={CYAN} strokeOpacity={isUpdated ? 0.75 : 0.28} strokeWidth="2" />
      ))}
      <path
        className="archive-pulse"
        style={{ "--level": 0.4 }}
        d={EDGES[4]?.d}
        pathLength="100"
        stroke="#fff"
        strokeWidth="2.5"
      />
      <path
        className="archive-pulse"
        style={{ "--level": 2 }}
        d={EDGES[5]?.d}
        pathLength="100"
        stroke="#fff"
        strokeWidth="2.5"
      />
      <g fill={CYAN} fillOpacity="0.28">
        <rect x="70" y="70" width="28" height="13" rx="4" />
        <rect x="51" y="95" width="22" height="11" rx="3.5" />
        <rect x="95" y="95" width="22" height="11" rx="3.5" />
        <rect x="123" y="95" width="22" height="11" rx="3.5" />
      </g>
      <g fill={CYAN}>
        <rect
          className="archive-node"
          style={{ "--level": 1.4 }}
          x="142"
          y="70"
          width="28"
          height="13"
          rx="4"
        />
        <rect
          className="archive-node"
          style={{ "--level": 3 }}
          x="167"
          y="95"
          width="22"
          height="11"
          rx="3.5"
        />
      </g>
      <g className="archive-node">
        <ReactIcon x="99" y="16" width="42" height="38" />
      </g>
    </ArchiveCover>
  )
}
