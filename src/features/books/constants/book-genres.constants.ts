import * as m from "@/paraglide/messages.js"

/** The genres of the old site. The shelves do not use them; its `?genre=` links still do. */
export const BOOK_GENRES: readonly { id: string; label: () => string }[] = [
  { id: "ottoman-history", label: m.library_genre_ottoman_history },
  { id: "literature", label: m.library_genre_literature },
  { id: "sufism", label: m.library_genre_sufism },
  { id: "turkish-history", label: m.library_genre_turkish_history },
  { id: "islamic-thought", label: m.library_genre_islamic_thought },
  { id: "world-civilizations", label: m.library_genre_world_civilizations },
  { id: "philosophy", label: m.library_genre_philosophy },
  { id: "science", label: m.library_genre_science },
  { id: "self-improvement", label: m.library_genre_self_improvement },
  { id: "memoirs", label: m.library_genre_memoirs },
  { id: "rome", label: m.library_genre_rome },
  { id: "biography", label: m.library_genre_biography },
  { id: "tafsir", label: m.library_genre_tafsir },
  { id: "city-history", label: m.library_genre_city_history },
  { id: "sira", label: m.library_genre_sira },
  { id: "creed", label: m.library_genre_creed },
  { id: "hadith", label: m.library_genre_hadith },
  { id: "republic", label: m.library_genre_republic },
  { id: "quran", label: m.library_genre_quran }
]
