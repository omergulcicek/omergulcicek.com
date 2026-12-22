const ASCII_LETTERS: Readonly<Record<string, string>> = {
  ç: "c",
  ğ: "g",
  ı: "i",
  ö: "o",
  ş: "s",
  ü: "u"
}

/** A player's photo file name: "Barış Alper Yılmaz" → "baris-alper-yilmaz". */
export function playerPhotoSlug(name: string) {
  return name
    .toLocaleLowerCase("tr")
    .replace(/[çğıöşü]/g, (letter) => ASCII_LETTERS[letter] ?? letter)
    .replace(/\s+/g, "-")
}

/** Up to two initials, shown in place of a missing photo: "Merih Demiral" → "MD". */
export function playerInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
}
