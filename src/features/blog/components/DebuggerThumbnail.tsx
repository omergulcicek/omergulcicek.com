/** A breakpoint: the debugger stops on its line, then steps through the next ones. */
export function DebuggerThumbnail() {
  return (
    <g className="debugger-thumbnail">
      <rect x="1" y="2" width="42" height="40" rx="6" className="panel" />
      <rect x="1" y="14" width="42" height="9" className="step tone-second" />
      <g className="trace-paper" strokeWidth="3.2">
        <path d="M16 10H31" />
        <path d="M16 18.5H36" />
        <path d="M16 27H28" />
        <path d="M16 35.5H33" />
      </g>
      <circle cx="8.5" cy="18.5" r="3.8" className="tone-accent" />
    </g>
  )
}
