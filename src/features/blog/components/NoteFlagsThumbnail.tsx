import { TurkishFlag } from "@/features/blog/components/TurkishFlag"

/**
 * The flags of Turkey and Israel in their official 2:3 and 8:11 proportions. Both drawings come from
 * Wikimedia Commons (public domain). Israel's blue is `currentColor`, so it can fade to grey.
 */
export function NoteFlagsThumbnail() {
  return (
    <g className="note-flags-thumbnail">
      <g transform="translate(20.6 24.8) scale(0.02125)" className="israel">
        <path d="M 0,0 H 1100 V 800 H 0 Z" fill="#fff" />
        <path d="M 0,75 H 1100 V 200 H 0 Z" fill="currentColor" />
        <path d="M 0,600 H 1100 V 725 H 0 Z" fill="currentColor" />
        <path
          d="M 423.81566,472.85253 H 676.18435 L 550.00001,254.29492 Z m 126.18435,72.85255 126.1843,-218.55765 H 423.81566 Z"
          stroke="currentColor"
          strokeWidth="27.5"
        />
      </g>
      <g transform="translate(0 2.2)">
        <TurkishFlag />
      </g>
    </g>
  )
}
