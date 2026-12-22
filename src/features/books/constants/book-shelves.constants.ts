import { BOOK_ORDER } from "@/features/books/constants/book-order.constants"
import * as m from "@/paraglide/messages.js"

export type BookSection = { id: string; label: () => string; bookIds: readonly string[] }
export type BookShelf = {
  id: string
  label: () => string
  /** The line of the drawn shelves it stands on. */
  row: 0 | 1 | 2
  /** Its first book stands on the far right. */
  startsRight?: boolean
  /** Stays one group in the list when it is picked; its sections become small labels inside. */
  isOneList?: boolean
  sections: readonly BookSection[]
}

/**
 * The shelves in the order of the page: history from Rome to the Republic on a line of its own,
 * then two lines with nearly the same number of books, so their spines are equally thick.
 */
export const BOOK_SHELVES: readonly BookShelf[] = [
  {
    id: "history",
    label: m.library_shelf_history,
    row: 0,
    isOneList: true,
    sections: [
      {
        id: "rome-byzantium",
        label: m.library_section_rome,
        bookIds: BOOK_ORDER["rome-byzantium"]
      },
      {
        id: "turks-seljuks",
        label: m.library_section_turks,
        bookIds: [...BOOK_ORDER.turks, ...BOOK_ORDER.seljuks]
      },
      {
        id: "ottomans",
        label: m.library_section_ottoman,
        bookIds: [
          ...BOOK_ORDER["ottoman-rise"],
          ...BOOK_ORDER["ottoman-fatih"],
          ...BOOK_ORDER["ottoman-suleyman"],
          ...BOOK_ORDER["ottoman-middle"],
          ...BOOK_ORDER["ottoman-tanzimat"],
          ...BOOK_ORDER["ottoman-abdulhamid"],
          ...BOOK_ORDER["ottoman-end"]
        ]
      },
      { id: "republic", label: m.library_section_republic, bookIds: BOOK_ORDER.republic }
    ]
  },
  {
    id: "life-stories",
    label: m.library_shelf_life_stories,
    row: 1,
    sections: [
      {
        id: "life-stories",
        label: m.library_shelf_life_stories,
        bookIds: BOOK_ORDER["life-stories"]
      }
    ]
  },
  {
    id: "literature",
    label: m.library_shelf_literature,
    row: 1,
    sections: [
      { id: "literature", label: m.library_genre_literature, bookIds: BOOK_ORDER.literature }
    ]
  },
  {
    id: "thought",
    label: m.library_shelf_thought,
    row: 1,
    sections: [
      { id: "philosophy", label: m.library_genre_philosophy, bookIds: BOOK_ORDER.philosophy },
      { id: "science", label: m.library_genre_science, bookIds: BOOK_ORDER.science },
      {
        id: "self-improvement",
        label: m.library_genre_self_improvement,
        bookIds: BOOK_ORDER["self-improvement"]
      }
    ]
  },
  {
    id: "culture",
    label: m.library_shelf_culture,
    row: 2,
    sections: [
      { id: "world", label: m.library_genre_world_civilizations, bookIds: BOOK_ORDER.world },
      { id: "cities", label: m.library_genre_city_history, bookIds: BOOK_ORDER.cities }
    ]
  },
  {
    id: "islam",
    label: m.library_shelf_islam,
    row: 2,
    startsRight: true,
    sections: [
      { id: "quran", label: m.library_genre_quran, bookIds: BOOK_ORDER.quran },
      {
        id: "islam-sources",
        label: m.library_section_sources,
        bookIds: BOOK_ORDER["islam-sources"]
      },
      { id: "islam-creed", label: m.library_section_creed, bookIds: BOOK_ORDER["islam-creed"] },
      {
        id: "islam-prophet",
        label: m.library_section_prophet,
        bookIds: BOOK_ORDER["islam-prophet"]
      },
      {
        id: "islam-masters",
        label: m.library_section_masters,
        bookIds: BOOK_ORDER["islam-masters"]
      },
      { id: "islam-today", label: m.library_section_today, bookIds: BOOK_ORDER["islam-today"] }
    ]
  }
]
