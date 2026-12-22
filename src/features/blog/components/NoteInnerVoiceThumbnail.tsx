/** A speech bubble within another: a book that talks with its own inner voice. */
export function NoteInnerVoiceThumbnail() {
  return (
    <g className="note-inner-voice-thumbnail">
      <path
        d="M22 1C34.6 1 45 9 45 20S34.6 39 22 39C19 39 16.4 38.6 14 37.8L4 43L6.4 33.4C1.6 30 -1 25.4 -1 20C-1 9 9.4 1 22 1Z"
        className="outer"
      />
      <g transform="translate(22 20)">
        <path
          d="M0 -9.6C6.6 -9.6 12 -5.4 12 0S6.6 9.6 0 9.6C-1.4 9.6 -2.8 9.4 -4 9L-9.6 11.4L-8.2 6.6C-10.6 4.8 -12 2.6 -12 0C-12 -5.4 -6.6 -9.6 0 -9.6Z"
          className="inner"
        />
      </g>
    </g>
  )
}
