import type { CSSProperties } from 'react'
import { asset } from '../../lib/asset'

export interface ImgProps {
  /** File name in `public/assets/` (e.g. `case01-key-main.jpg`) or an absolute/URL path. */
  src: string
  /** Meaningful Korean alt text. Use `""` only for purely decorative images. */
  alt: string
  /** Intrinsic pixel size of the file (prevents layout shift). */
  width: number
  height: number
  /** Above-the-fold image: eager + fetchpriority=high. Default false (lazy). */
  priority?: boolean
  className?: string
  style?: CSSProperties
  /** Rendered width per breakpoint, for picking a WebP size. Default `100vw`. */
  sizes?: string
}

/** Same list as scripts/build-webp.mjs: a `-{w}.webp` exists when the original is wider than w. */
const VARIANT_WIDTHS = [800, 1600]
const RASTER = /\.(jpe?g|png)$/i

function webpSrcSet(file: string, width: number): string {
  const base = file.replace(RASTER, '')
  return [
    ...VARIANT_WIDTHS.filter((w) => width > w).map((w) => `${asset(`${base}-${w}.webp`)} ${w}w`),
    `${asset(`${base}.webp`)} ${width}w`,
  ].join(', ')
}

/**
 * <img> with width/height, lazy loading below the fold and async decoding. Resolves asset paths under the Vite base.
 * JPG/PNG files in public/assets are served as WebP (full size + 800/1600 variants from `npm run images`)
 * through <picture>; the original stays as the fallback. <picture> uses `display: contents`, so the
 * img's own class keeps styling it as before.
 */
export function Img({ src, alt, width, height, priority = false, className, style, sizes }: ImgProps) {
  const isAsset = !(/^(https?:)?\/\//.test(src) || src.startsWith('/'))
  const url = isAsset ? asset(src) : src
  const img = (
    <img
      src={url}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'auto' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={className}
      style={style}
    />
  )
  if (!isAsset || !RASTER.test(src)) return img
  return (
    <picture style={{ display: 'contents' }}>
      <source type="image/webp" srcSet={webpSrcSet(src, width)} sizes={sizes ?? '100vw'} />
      {img}
    </picture>
  )
}
