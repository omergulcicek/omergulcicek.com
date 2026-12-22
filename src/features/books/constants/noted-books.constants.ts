type NotedBook = {
  /** A book of `BOOKS`. */
  bookId: string
  noteSlug: string
  /** The score in the note, out of 5. */
  score: number
  isFavorite?: boolean
}

/**
 * The books that have a note, newest note first. Scores and the favorite come from the notes.
 * TODO: nothing else marks a favorite in the data. Ömer can name more books to feature.
 */
export const NOTED_BOOKS: readonly NotedBook[] = [
  {
    bookId: "fatih-sultan-mehmed-717193",
    noteSlug: "fatih-sultan-mehmed-dogunun-ve-batinin-efendisi",
    score: 5,
    isFavorite: true
  },
  { bookId: "japonizm-ciltli-499470", noteSlug: "japonizm", score: 4 },
  {
    bookId: "gelecegi-kesfedenler-dijital-cagin-biyografisi-416958",
    noteSlug: "walter-isaacson-gelecegi-kesfedenler",
    score: 3.5
  },
  {
    bookId: "hemdem-kalpten-kalbe-bir-yol-vardir-677801",
    noteSlug: "sait-kosk-hemdem",
    score: 4
  }
]
