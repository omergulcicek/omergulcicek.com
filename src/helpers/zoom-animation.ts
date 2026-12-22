/** How something on the page grows to its large size. Closing plays it backwards, a little faster. */
export const ZOOM_OPEN = {
  duration: 380,
  easing: "cubic-bezier(0.2, 0, 0.2, 1)",
  fill: "backwards"
} satisfies KeyframeAnimationOptions

export const ZOOM_CLOSE = {
  ...ZOOM_OPEN,
  duration: 300,
  fill: "forwards"
} satisfies KeyframeAnimationOptions

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

const getCenter = ({ left, top, width, height }: DOMRect) => ({
  x: left + width / 2,
  y: top + height / 2
})

/**
 * The frames that take a large photo from the small one on the page to its own place, `target`. The
 * small one may be a tilted crop, so the large one starts with the same tilt and edges.
 */
export function getPhotoZoom(
  photo: HTMLElement,
  origin: HTMLElement,
  target = getCenter(photo.getBoundingClientRect())
): Keyframe[] {
  const { offsetWidth: width, offsetHeight: height } = photo
  const scale = Math.max(origin.offsetWidth / width, origin.offsetHeight / height)
  // A photo that has not loaded has no place to start from.
  if (!scale || !Number.isFinite(scale)) return [{ opacity: 0 }, { opacity: 1 }]

  const from = getCenter(origin.getBoundingClientRect())
  const { rotate, borderRadius } = getComputedStyle(origin)
  const insetX = (width - origin.offsetWidth / scale) / 2
  const insetY = (height - origin.offsetHeight / scale) / 2

  return [
    {
      transform: `translate(${from.x - target.x}px, ${from.y - target.y}px) rotate(${rotate === "none" ? "0deg" : rotate}) scale(${scale})`,
      clipPath: `inset(${insetY}px ${insetX}px round ${(parseFloat(borderRadius) || 0) / scale}px)`
    },
    {
      transform: "translate(0px, 0px) rotate(0deg) scale(1)",
      clipPath: `inset(0px 0px round ${getComputedStyle(photo).borderRadius})`
    }
  ]
}

/**
 * Stops the wheel from scrolling the page behind an open dialog. Hiding the page's scrollbar would
 * shift the page. Pinching still zooms.
 */
export function blockWheel(dialog: HTMLElement) {
  const stop = (event: WheelEvent) => {
    if (!event.ctrlKey) event.preventDefault()
  }
  dialog.addEventListener("wheel", stop, { passive: false })
  return () => dialog.removeEventListener("wheel", stop)
}

/** Keys that would scroll the page behind an open dialog. */
export const SCROLL_KEYS = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"]
