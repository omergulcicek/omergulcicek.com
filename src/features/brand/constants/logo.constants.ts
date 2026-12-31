import * as m from "@/paraglide/messages.js"

/** What each part of the logo stands for, in the order the story shows them. */
export const LOGO_PARTS = [
  { part: "dot", title: m.brand_dot_title, text: m.brand_dot_text },
  { part: "code", title: m.brand_code_title, text: m.brand_code_text },
  { part: "rose", title: m.brand_rose_title, text: m.brand_rose_text },
  { part: "frame", title: m.brand_frame_title, text: m.brand_frame_text }
] as const

/** The colors of `logo.css` as they are written elsewhere. */
export const LOGO_COLORS = [
  { hex: "#0462D3", name: m.brand_color_blue },
  { hex: "#92C1FF", name: m.brand_color_light_blue },
  { hex: "#FF544C", name: m.brand_color_red },
  { hex: "#FFFFFF", name: m.brand_color_white }
] as const

export const LOGO_FILES = {
  tile: "/img/brand/gul-logo.svg",
  mark: "/img/brand/gul-logo-zeminsiz.svg"
} as const

/** The post about the logo. It is only in Turkish. */
export const LOGO_POST_SLUG = "yeni-logom"
