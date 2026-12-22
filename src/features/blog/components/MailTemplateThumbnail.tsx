/** A mail template: the letter slides into its envelope and comes out again. */
export function MailTemplateThumbnail() {
  return (
    <g className="mail-template-thumbnail">
      <path d="M1 20L19.500 6.5A4 4 0 0 1 24.5 6.5L43 20V36H1Z" className="tone-second" />
      <g className="letter">
        <rect x="7" y="1" width="30" height="30" rx="3" className="tone-paper" />
        <path d="M13 8H31" className="trace-accent" strokeWidth="4" />
        <rect x="11.5" y="13" width="9" height="9" rx="1.5" className="tone-gray" />
        <rect x="23.5" y="13" width="9" height="9" rx="1.5" className="tone-gray" />
      </g>
      <path d="M1 20L22 33L43 20V39A4 4 0 0 1 39 43H5A4 4 0 0 1 1 39Z" className="tone-accent" />
    </g>
  )
}
