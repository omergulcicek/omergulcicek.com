import portreLogo from "@/assets/portre-logo.svg"

/** Portre's logo, its happy ghost. It has a background of its own, so it fills the frame. */
export function PortreThumbnail() {
  return <image href={portreLogo} x="-14" y="-14" width="72" height="72" />
}
