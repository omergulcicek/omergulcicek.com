import { expect, it } from "vitest"

import { readImageSize } from "@/features/blog/helpers/read-image-size"

/** A file of 40 bytes with the given bytes at the given places. */
function file(parts: Record<number, readonly number[] | string>) {
  const bytes = new Uint8Array(40)
  for (const [at, part] of Object.entries(parts)) {
    bytes.set(typeof part === "string" ? new TextEncoder().encode(part) : part, Number(at))
  }
  return bytes
}

const size = { width: 640, height: 300 }

it.each([
  ["PNG", file({ 0: [0x89, 0x50, 0x4e, 0x47], 16: [0, 0, 2, 0x80], 20: [0, 0, 1, 0x2c] })],
  ["GIF", file({ 0: "GIF89a", 6: [0x80, 2, 0x2c, 1] })],
  ["lossy WebP", file({ 0: "RIFF", 8: "WEBPVP8 ", 26: [0x80, 2, 0x2c, 1] })],
  ["extended WebP", file({ 0: "RIFF", 8: "WEBPVP8X", 24: [0x7f, 2, 0, 0x2b, 1, 0] })],
  ["lossless WebP", file({ 0: "RIFF", 8: "WEBPVP8L", 21: [0x7f, 0xc2, 0x4a, 0] })],
  [
    "JPEG after another block",
    file({ 0: [0xff, 0xd8, 0xff, 0xe0, 0, 4, 0, 0, 0xff, 0xc0, 0, 17, 8, 1, 0x2c, 2, 0x80] })
  ],
  ["SVG", new TextEncoder().encode('<svg viewBox="0 0 640 300" xmlns="x"></svg>')]
])("reads the size of a %s", (_format, bytes) => expect(readImageSize(bytes)).toEqual(size))

it("is empty for another format", () => {
  expect(readImageSize(file({ 0: "%PDF" }))).toBeNull()
  expect(readImageSize(new Uint8Array(4))).toBeNull()
})
