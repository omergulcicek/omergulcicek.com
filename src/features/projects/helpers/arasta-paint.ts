/**
 * Darkens a paint as the evening comes. `--night` goes from 0 to 1 in `project-covers.css`, and
 * `--dim` is how much of the color the night takes.
 */
export const shade = (color: string) =>
  `color-mix(in oklab, ${color}, #10162e calc(14% + var(--night) * var(--dim)))`
