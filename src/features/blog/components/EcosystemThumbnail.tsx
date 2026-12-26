import { ViraStackIcon } from "@/components/shared/icons/virastack"

/** ViraStack's mark among the tiles of its products. */
export function EcosystemThumbnail() {
  return (
    <g className="ecosystem-thumbnail">
      <g className="part" style={{ "--level": 0, "--x": "-3px", "--y": "-3px" }}>
        <rect width="15.5" height="15.5" rx="4.2" className="tint-1" />
        <g transform="translate(1.95 1.95) scale(.48)">
          <path d="M12 3L23 9.5L12 16L1 9.5Z" className="tone-white" />
          <path d="M6 14.5V18C8 21.5 16 21.5 18 18V14.5L12 18Z" className="tone-white" />
        </g>
      </g>
      <g className="part" style={{ "--level": 1, "--x": "3px", "--y": "-3px" }}>
        <rect x="28.5" width="15.5" height="15.5" rx="4.2" className="tint-2" />
        <g transform="translate(30.4 1.9) scale(.49)">
          <path
            d="M12 15v5s3-.5 4-2c1-1.6 0-5 0-5M9 12H4s.5-3 2-4c1.6-1 5 0 5 0M9 12a22 22 0 0 1 2-4A13 13 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"
            className="tone-white"
          />
        </g>
      </g>
      <g className="part" style={{ "--level": 2, "--x": "3px", "--y": "3px" }}>
        <rect x="28.5" y="28.5" width="15.5" height="15.5" rx="4.2" className="tint-3" />
        <g transform="translate(29.5 29.5) scale(.56)">
          <path
            d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z"
            className="tone-white"
          />
        </g>
      </g>
      <g className="part" style={{ "--level": 3, "--x": "-3px", "--y": "3px" }}>
        <rect y="28.5" width="15.5" height="15.5" rx="4.2" className="tint-4" />
        <path
          d="M7.75 31.3A4 4 0 0 0 3.7 35.3C3.7 38.3 7.75 41.5 7.75 41.5S11.8 38.3 11.8 35.3A4 4 0 0 0 7.75 31.3Z"
          className="tone-white"
        />
      </g>
      <circle cx="22" cy="22" r="15.5" className="tone-card" />
      <ViraStackIcon x="7.5" y="7.5" width="29" height="29" />
    </g>
  )
}
