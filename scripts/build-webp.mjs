/**
 * Generate WebP copies of every JPG/PNG in public/assets (next to the originals):
 *   name.webp        full size
 *   name-800.webp    800px wide, if the original is wider than 800
 *   name-1600.webp   1600px wide, if the original is wider than 1600
 * <Img> (src/components/ui/Img.tsx) builds the same srcset from the intrinsic width,
 * so keep VARIANT_WIDTHS in both files in step. Originals stay as the <img> fallback.
 *
 * Run after adding or replacing an image: npm run images
 */
import { readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const VARIANT_WIDTHS = [800, 1600]
const dir = fileURLToPath(new URL('../public/assets/', import.meta.url))
const files = (await readdir(dir)).filter((f) => /\.(jpe?g|png)$/i.test(f))

let before = 0
let after = 0
for (const file of files) {
  const src = join(dir, file)
  const base = file.replace(/\.(jpe?g|png)$/i, '')
  const isPng = /\.png$/i.test(file)
  const { width } = await sharp(src).metadata()
  const opts = isPng ? { quality: 82, alphaQuality: 90, effort: 6 } : { quality: 78, effort: 6 }

  const full = join(dir, `${base}.webp`)
  await sharp(src).webp(opts).toFile(full)
  const srcSize = (await stat(src)).size
  const webpSize = (await stat(full)).size
  before += srcSize
  after += webpSize
  const variants = []
  for (const w of VARIANT_WIDTHS) {
    if (width > w) {
      const out = join(dir, `${base}-${w}.webp`)
      await sharp(src).resize({ width: w }).webp(opts).toFile(out)
      variants.push(`${w}w ${Math.round((await stat(out)).size / 1024)}KB`)
    }
  }
  console.log(
    `${file.padEnd(28)} ${String(Math.round(srcSize / 1024)).padStart(4)}KB -> ${String(Math.round(webpSize / 1024)).padStart(4)}KB` +
      (variants.length ? `  (${variants.join(', ')})` : ''),
  )
}
console.log(`total full size: ${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB`)
