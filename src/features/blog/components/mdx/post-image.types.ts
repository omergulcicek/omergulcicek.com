/** Finds an image a post names by its address. Null when there is no such file. */
export type GetPostImage = (
  src: string
) => { src: string; width: number; height: number; srcSet?: string } | null
