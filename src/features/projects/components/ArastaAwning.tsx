import { shade } from "@/features/projects/helpers/arasta-paint"

const SLICES = [0, 1, 2, 3, 4, 5, 6, 7]
const SLICE_WIDTH = 24

/** Every awning in the town is white and the shop's own color. */
export function ArastaAwning({ color }: { color: string }) {
  return SLICES.map((slice) => (
    <path
      key={slice}
      d={`M${slice * SLICE_WIDTH - 4} 0h24v9q-12 9-24 0Z`}
      fill={shade(slice % 2 ? "#ffffff" : color)}
    />
  ))
}
