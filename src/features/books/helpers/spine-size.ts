/**
 * How thick and tall a book's spine is drawn. Made up from the id, so the shelf looks natural and
 * is the same on every render; these are not the sizes of the real books.
 */
export function getSpineSize(id: string) {
  let hash = 7
  for (const character of id) hash = (hash * 31 + character.charCodeAt(0)) % 9973

  return { grow: 4 + (hash % 4), height: 74 + (hash % 27) }
}
