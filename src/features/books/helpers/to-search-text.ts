/**
 * A text without its case, accents and apostrophes, so "fatih" finds "Fâtih" and "kuran" finds
 * "Kur'an". Turkish casing first, so "I" becomes "ı" and then "i".
 */
export function toSearchText(text: string) {
  return text
    .toLocaleLowerCase("tr")
    .replaceAll("ı", "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
}
