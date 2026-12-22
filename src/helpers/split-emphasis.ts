type TextPart = { text: string; emphasized: boolean }

/** Splits a message at its `*emphasized*` parts, so one translated sentence can hold highlights. */
export function splitEmphasis(message: string): TextPart[] {
  return message
    .split("*")
    .map((text, index) => ({ text, emphasized: index % 2 === 1 }))
    .filter(({ text }) => text !== "")
}

/** The message without its emphasis marks, for places that hold plain text such as meta tags. */
export function stripEmphasis(message: string): string {
  return splitEmphasis(message)
    .map(({ text }) => text)
    .join("")
}
