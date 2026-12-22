// The queue that Google Analytics reads.
declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

export {}
