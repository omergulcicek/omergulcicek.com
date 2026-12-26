import cappadocia from "@/assets/about-cappadocia-small.webp"
import cumalikizik from "@/assets/about-cumalikizik-small.webp"
import kuzguncuk from "@/assets/about-kuzguncuk-small.webp"
import ormanya from "@/assets/about-ormanya-small.webp"
import reading from "@/assets/about-reading-small.webp"

import * as m from "@/paraglide/messages.js"

/** The photos of the about page, in the order they come. All of them are upright, 4 by 5. */
export const ABOUT_PHOTOS = [
  { src: ormanya, place: m.about_photo_forest_place, alt: m.about_photo_forest_alt },
  { src: kuzguncuk, place: m.about_photo_kuzguncuk_place, alt: m.about_photo_kuzguncuk_alt },
  { src: cappadocia, place: m.about_photo_cappadocia_place, alt: m.about_photo_cappadocia_alt },
  { src: reading, place: m.about_photo_reading_place, alt: m.about_photo_reading_alt },
  {
    src: cumalikizik,
    place: m.about_photo_cumalikizik_place,
    alt: m.about_photo_cumalikizik_alt
  }
]
