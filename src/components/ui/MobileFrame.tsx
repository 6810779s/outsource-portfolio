import type { CSSProperties } from 'react'
import { cx } from '../../lib/cx'
import { Img } from './Img'
import styles from './MobileFrame.module.css'

export interface MobileFrameProps {
  /** `*-cover-mobile.png`: the PNG already contains bezel + Dynamic Island, transparent outside. */
  src: string
  alt: string
  /** Intrinsic size of the PNG (all cover-mobile files are 559 x 1173). */
  width?: number
  height?: number
  /** Rendered width in px (height follows the 414:868 ratio). Figma: hero mobile 257, case cover 280. */
  displayWidth?: number
  priority?: boolean
  className?: string
  style?: CSSProperties
}

/**
 * Figma MobileFrame (9:27). The bezel is part of the PNG, so this is just the image
 * plus a drop-shadow (Shadow/Card scaled). Do not draw a CSS bezel on top.
 */
export function MobileFrame({
  src,
  alt,
  width = 559,
  height = 1173,
  displayWidth,
  priority,
  className,
  style,
}: MobileFrameProps) {
  return (
    <div
      className={cx(styles.frame, className)}
      style={displayWidth ? { width: displayWidth, ...style } : style}
    >
      <Img src={src} alt={alt} width={width} height={height} priority={priority} className={styles.img} />
    </div>
  )
}
