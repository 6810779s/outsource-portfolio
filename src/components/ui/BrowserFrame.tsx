import type { CSSProperties } from 'react'
import { asset } from '../../lib/asset'
import { cx } from '../../lib/cx'
import { Img } from './Img'
import styles from './BrowserFrame.module.css'

export interface BrowserFrameProps {
  /** Text in the URL field, verbatim from the spec (e.g. `www.biblesforkorea.org`). */
  url: string
  /** Screen image in `public/assets/` (toolbar already cropped off). */
  src: string
  alt: string
  /** Intrinsic size of the image file. */
  width: number
  height: number
  /** Hero / cover image: eager + high priority. */
  priority?: boolean
  /** Drop the card shadow (default: Shadow/Card). */
  flat?: boolean
  /** `sizes` for the responsive image (rendered width per breakpoint). */
  sizes?: string
  className?: string
  style?: CSSProperties
}

/**
 * Figma BrowserFrame (9:17). Frame, toolbar, 3 dots and URL text are HTML/CSS;
 * the screen is a 16:10 box with the image `object-fit: cover; object-position: top`.
 * Width is fluid (100% of its parent); set the width on the parent or via `style`.
 */
export function BrowserFrame({
  url,
  src,
  alt,
  width,
  height,
  priority,
  flat,
  sizes,
  className,
  style,
}: BrowserFrameProps) {
  return (
    <div className={cx(styles.frame, flat && styles.flat, className)} style={style}>
      <div className={styles.toolbar} aria-hidden="true">
        <img className={styles.dots} src={asset('browser-dots.svg')} alt="" width={42} height={10} />
        <span className={styles.url}>{url}</span>
        <span className={styles.spacer} />
      </div>
      <div className={styles.screen}>
        <Img src={src} alt={alt} width={width} height={height} priority={priority} sizes={sizes} className={styles.img} />
      </div>
    </div>
  )
}
