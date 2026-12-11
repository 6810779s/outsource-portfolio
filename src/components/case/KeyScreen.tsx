import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { BrowserFrame } from '../ui/BrowserFrame'
import styles from './KeyScreen.module.css'

export interface KeyScreenProps {
  /** Caption under the frame (Caption/13 Medium muted), verbatim. */
  caption: string
  /** BrowserFrame content. Omit and pass `children` for non-browser slots (Case 04 mobile pair, Case 05 TextCard). */
  browser?: { url: string; src: string; alt: string; width: number; height: number }
  children?: ReactNode
  /** `sizes` for the browser screenshot (rendered width per breakpoint). */
  sizes?: string
  className?: string
}

/** Key screen <figure>: frame (or custom children) + caption 16px below. Stretches to grid row height. */
export function KeyScreen({ caption, browser, children, sizes, className }: KeyScreenProps) {
  return (
    <figure className={cx(styles.figure, className)}>
      <div className={styles.media}>
        {browser ? (
          <BrowserFrame
            url={browser.url}
            src={browser.src}
            alt={browser.alt}
            width={browser.width}
            height={browser.height}
            sizes={sizes}
          />
        ) : (
          children
        )}
      </div>
      <figcaption className={cx('t-caption-13', 'c-muted')}>{caption}</figcaption>
    </figure>
  )
}
