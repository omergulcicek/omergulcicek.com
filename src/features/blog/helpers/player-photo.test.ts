import { expect, it } from "vitest"

import { playerInitials, playerPhotoSlug } from "@/features/blog/helpers/player-photo"

it("names the photo after the player", () => {
  expect(playerPhotoSlug("Barış Alper Yılmaz")).toBe("baris-alper-yilmaz")
  expect(playerPhotoSlug("İsmail Yüksek")).toBe("ismail-yuksek")
})

it("falls back to at most two initials", () => {
  expect(playerInitials("Merih Demiral")).toBe("MD")
  expect(playerInitials("Barış Alper Yılmaz")).toBe("BA")
})
