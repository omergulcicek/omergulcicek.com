/** A select taken as behaviors: it opens, it selects, and an agent's cursor works it. */
export function UiSdkThumbnail() {
  return (
    <g className="ui-sdk-thumbnail">
      <rect width="40" height="11" rx="3.5" className="surface" />
      <rect x="4" y="4.3" width="17" height="2.4" rx="1.2" className="value" />
      <path d="M30 4.3L32.8 7L35.6 4.3" className="chevron" />
      <rect y="13.5" width="40" height="30.5" rx="4" className="surface" />
      <rect x="6" y="18.3" width="18" height="2.4" rx="1.2" className="option" />
      <rect x="6" y="37.3" width="14" height="2.4" rx="1.2" className="option" />
      <g className="part" style={{ "--level": 0 }}>
        <rect x="2.5" y="24.75" width="35" height="8.5" rx="2.5" className="selected" />
        <rect x="6" y="27.8" width="20" height="2.4" rx="1.2" className="label" />
      </g>
      <g className="part" style={{ "--level": 1 }}>
        <path d="M30 27V41.9L34 38.3L36.5 44L39.6 42.7L37 37.2H42.2Z" className="cursor" />
      </g>
    </g>
  )
}
