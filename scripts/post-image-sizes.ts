// Writes the pixel size of the posts' images to a JSON file, so a page reserves their space before
// they load. Run `pnpm posts:image-sizes` after adding an image to `public/blog`.
import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join, relative } from "node:path"

import { readImageSize } from "../src/features/blog/helpers/read-image-size.ts"

const PUBLIC = "public"
const FOLDERS = ["blog", "img"]
const OUTPUT = "src/features/blog/constants/post-image-sizes.json"

const sizes: [path: string, size: [number, number]][] = []
for (const folder of FOLDERS) {
  const entries = readdirSync(join(PUBLIC, folder), { recursive: true, withFileTypes: true })
  for (const entry of entries) {
    if (!entry.isFile() || !/\.(?:webp|png|jpe?g|gif|svg)$/i.test(entry.name)) continue

    const file = join(entry.parentPath, entry.name)
    const size = readImageSize(new Uint8Array(readFileSync(file)))
    if (!size) throw new Error(`Could not read the size of ${file}`)
    sizes.push([`/${relative(PUBLIC, file)}`, [size.width, size.height]])
  }
}

sizes.sort(([a], [b]) => (a < b ? -1 : 1))
writeFileSync(OUTPUT, `${JSON.stringify(Object.fromEntries(sizes))}\n`)
process.stdout.write(`${sizes.length} images\n`)
