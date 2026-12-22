/** A barrel full of files. */
export function BarrelFileThumbnail() {
  return (
    <g className="barrel-file-thumbnail">
      <g className="part" style={{ "--level": 0, "--y": "-3px" }}>
        <g transform="rotate(-24 22 34)">
          <rect
            x="15.5"
            y="-2"
            width="13"
            height="26"
            rx="2.4"
            className="tint-1 trace-card"
            strokeWidth="1.6"
            paintOrder="stroke"
          />
          <path d="M19 3H25M19 7.5H23.5" className="trace-white" strokeWidth="1.8" />
        </g>
      </g>
      <g className="part" style={{ "--level": 1, "--y": "-3px" }}>
        <g transform="rotate(24 22 34)">
          <rect
            x="15.5"
            y="-2"
            width="13"
            height="26"
            rx="2.4"
            className="tint-2 trace-card"
            strokeWidth="1.6"
            paintOrder="stroke"
          />
          <path d="M19 3H25M19 7.5H23.5" className="trace-white" strokeWidth="1.8" />
        </g>
      </g>
      <g className="part" style={{ "--level": 2, "--y": "-3px" }}>
        <g transform="rotate(0 22 34)">
          <rect
            x="15.5"
            y="-2"
            width="13"
            height="26"
            rx="2.4"
            className="tint-3 trace-card"
            strokeWidth="1.6"
            paintOrder="stroke"
          />
          <path d="M19 3H25M19 7.5H23.5" className="trace-white" strokeWidth="1.8" />
        </g>
      </g>
      <path d="M6 17H38C41.5 25 41.5 36 38 44H6C2.5 36 2.5 25 6 17Z" className="tone-accent" />
      <path
        d="M15.5 17C14 25 14 36 15.5 44M28.5 17C30 25 30 36 28.5 44"
        className="trace-second"
        strokeWidth="1.6"
      />
      <path d="M4.6 22.5H39.4M4.6 38.5H39.4" className="trace-gray" strokeWidth="3.2" />
    </g>
  )
}
