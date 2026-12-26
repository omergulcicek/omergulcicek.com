/** GitHub's contribution squares: a new day's commits shade them one by one. */
export function GitStatsThumbnail() {
  return (
    <g className="git-stats-thumbnail">
      <rect
        x="1"
        y="1"
        width="12"
        height="12"
        rx="3"
        className="day level-1"
        style={{ "--level": 0 }}
      />
      <rect
        x="16"
        y="1"
        width="12"
        height="12"
        rx="3"
        className="day level-3"
        style={{ "--level": 1 }}
      />
      <rect
        x="31"
        y="1"
        width="12"
        height="12"
        rx="3"
        className="day level-2"
        style={{ "--level": 2 }}
      />
      <rect
        x="1"
        y="16"
        width="12"
        height="12"
        rx="3"
        className="day level-4"
        style={{ "--level": 1 }}
      />
      <rect
        x="16"
        y="16"
        width="12"
        height="12"
        rx="3"
        className="day level-2"
        style={{ "--level": 2 }}
      />
      <rect
        x="31"
        y="16"
        width="12"
        height="12"
        rx="3"
        className="day level-4"
        style={{ "--level": 3 }}
      />
      <rect
        x="1"
        y="31"
        width="12"
        height="12"
        rx="3"
        className="day level-2"
        style={{ "--level": 2 }}
      />
      <rect
        x="16"
        y="31"
        width="12"
        height="12"
        rx="3"
        className="day level-4"
        style={{ "--level": 3 }}
      />
      <rect
        x="31"
        y="31"
        width="12"
        height="12"
        rx="3"
        className="day level-3"
        style={{ "--level": 4 }}
      />
    </g>
  )
}
