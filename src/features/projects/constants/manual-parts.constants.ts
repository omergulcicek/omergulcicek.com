/**
 * The parts of the cabinet that the Readme Manual draws, from its own code. The cabinet stands on
 * y = 0 around x = 0. Each part is one path with its three visible faces, in the order they are painted.
 */
type ManualPart = {
  id: string
  d: string
  /** Where the part comes from, along the axes of the drawing. */
  x: number
  y: number
  /** When it arrives. */
  level: number
}

/** The parts behind whatever stands on the shelf. */
export const CABINET_BACK: readonly ManualPart[] = [
  {
    id: "base",
    d: "M-28.3-28.3L50.6.3L28.3 18.3L-50.6-10.3ZM-50.6-10.3L28.3 18.3V23.3L-50.6-5.3ZM28.3 18.3L50.6.3V5.3L28.3 23.3Z",
    x: 0,
    y: 0,
    level: 3
  },
  {
    id: "back",
    d: "M-23.6-112.6L45.9-87.4L44.1-85.9L-25.5-111.1ZM-25.5-111.1L44.1-85.9V.1L-25.5-25.1ZM44.1-85.9L45.9-87.4V-1.4L44.1.1Z",
    x: 12,
    y: -10,
    level: 4
  },
  {
    id: "left",
    d: "M-28.3-114.3L-23.6-112.6L-45.9-94.6L-50.6-96.3ZM-50.6-96.3L-45.9-94.6V-8.6L-50.6-10.3ZM-45.9-94.6L-23.6-112.6V-26.6L-45.9-8.6Z",
    x: -28,
    y: -10,
    level: 5
  },
  {
    id: "shelf",
    d: "M-25.5-70.1L44.1-44.9L23.6-28.4L-45.9-53.6ZM-45.9-53.6L23.6-28.4V-24.4L-45.9-49.6ZM23.6-28.4L44.1-44.9V-40.9L23.6-24.4Z",
    x: -24.8,
    y: 20,
    level: 6
  }
]

/** The parts in front of it. */
export const CABINET_FRONT: readonly ManualPart[] = [
  {
    id: "right",
    d: "M45.9-87.4L50.6-85.7L28.3-67.7L23.6-69.4ZM23.6-69.4L28.3-67.7V18.3L23.6 16.6ZM28.3-67.7L50.6-85.7V.3L28.3 18.3Z",
    x: 28.2,
    y: 10.2,
    level: 7
  },
  {
    id: "top",
    d: "M-28.3-119.3L50.6-90.7L28.3-72.7L-50.6-101.3ZM-50.6-101.3L28.3-72.7V-67.7L-50.6-96.3ZM28.3-72.7L50.6-90.7V-85.7L28.3-67.7Z",
    x: 0,
    y: -30,
    level: 8
  }
]

export const CABINET_DOOR =
  "M-44.1-51.1L25.5-25.9L23.6-24.4L-45.9-49.6ZM-45.9-49.6L23.6-24.4V16.6L-45.9-8.6ZM23.6-24.4L25.5-25.9V15.1L23.6 16.6ZM19.9-20.8C19.9-19.7 19-19.1 18-19.5C16.9-19.8 16.1-21 16.1-22.1C16.1-23.2 16.9-23.8 18-23.5C19-23.1 19.9-21.9 19.9-20.8Z"

/** How far the door floats in front of the cabinet before it is attached. */
export const DOOR_OFFSET = { x: 22.8, y: 30 }

export const BOOKS =
  "M-23.2-94.2L-16.7-91.8L-29.1-81.8L-35.6-84.2ZM-35.6-84.2L-29.1-81.8V-51.8L-35.6-54.2ZM-29.1-81.8L-16.7-91.8V-61.8L-29.1-51.8ZM-11-92.8L-3.5-90.1L-15.9-80.1L-23.4-82.8ZM-23.4-82.8L-15.9-80.1V-47.1L-23.4-49.8ZM-15.9-80.1L-3.5-90.1V-57.1L-15.9-47.1Z"
export const GRAY_BOOK =
  "M-16.7-86.8L-11-84.8L-23.4-74.8L-29.1-76.8ZM-29.1-76.8L-23.4-74.8V-49.8L-29.1-51.8ZM-23.4-74.8L-11-84.8V-59.8L-23.4-49.8Z"
