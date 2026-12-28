/**
 * The logo of the header on its blue tile. Only the Apple icon fills its square, since iOS cuts the
 * corners itself. Browsers keep favicons for a long time: raise the version whenever the image
 * changes.
 */
const VERSION = 5

export const ICONS = {
  ico: `/favicon.ico?v=${VERSION}`,
  png32: `/favicon-32.png?v=${VERSION}`,
  png192: `/icon-192.png?v=${VERSION}`,
  png512: `/icon-512.png?v=${VERSION}`,
  appleTouch: `/apple-touch-icon.png?v=${VERSION}`
} as const
