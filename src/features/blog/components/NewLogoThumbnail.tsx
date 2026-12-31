import { LogoShape } from "@/components/shared/LogoShape"

/** The site's own logo. Its blue fills the frame, and the corners look for their focus. */
export function NewLogoThumbnail() {
  return (
    <g className="logo-mark">
      <rect className="logo-ground" x="-14" y="-14" width="72" height="72" />
      <g transform="translate(22 22) scale(0.33)">
        <LogoShape />
      </g>
    </g>
  )
}
