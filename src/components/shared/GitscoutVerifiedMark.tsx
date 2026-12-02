type GitscoutVerifiedMarkProps = { label: string }

/** The verified seal next to the name on a Gitscout card. */
export function GitscoutVerifiedMark({ label }: GitscoutVerifiedMarkProps) {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label={label} className="size-4.5 shrink-0">
      <path
        className="fill-[var(--gs-verified)]"
        d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
      />
      <path
        d="m9 12 2 2 4-4"
        fill="none"
        className="stroke-white"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
