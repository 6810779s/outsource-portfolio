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
  sizes?: string
}

/** <img> with width/height, lazy loading below the fold and async decoding. Resolves asset paths under the Vite base. */
export function Img({ src, alt, width, height, priority = false, className, style, sizes }: ImgProps) {
  const url = /^(https?:)?\/\//.test(src) || src.startsWith('/') ? src : asset(src)
  return (
    <img
      src={url}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className={className}
      style={style}
      sizes={sizes}
    />
  )
}
