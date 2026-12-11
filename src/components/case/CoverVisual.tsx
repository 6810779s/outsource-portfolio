import { cx } from '../../lib/cx'
import { BrowserFrame } from '../ui/BrowserFrame'
import { MobileFrame } from '../ui/MobileFrame'
import styles from './CoverVisual.module.css'

export interface CoverImage {
  src: string
  alt: string
  width: number
  height: number
}

export interface CoverVisualProps {
  /** Desktop screen inside a BrowserFrame. */
  browser: CoverImage & { url: string }
  /** Optional phone PNG (bezel included). Cases 01, 02, 04, 06. */
  mobile?: CoverImage
  /**
   * BrowserFrame width on the 1200 canvas. Figma: 1080 with a phone (01, 02, 04),
   * 1000 (06), 1200 without a phone (03, 05). Default: 1080 if `mobile` else 1200.
   */
  browserWidth?: number
  className?: string
}

/**
 * Case cover visual (Figma Cover/Visual, 1200 x 805).
 * Desktop/tablet: BrowserFrame top-left + MobileFrame (280 wide) overlapping bottom-right at left 920, top 218.
 * Mobile (< 768): only one frame. Phone if the case has one, otherwise the browser frame.
 */
export function CoverVisual({ browser, mobile, browserWidth, className }: CoverVisualProps) {
  const bw = browserWidth ?? (mobile ? 1080 : 1200)
  return (
    <div className={cx(styles.visual, mobile && styles.withPhone, className)}>
      <div className={styles.browser} style={{ width: `${(bw / 1200) * 100}%` }}>
        <BrowserFrame
          url={browser.url}
          src={browser.src}
          alt={browser.alt}
          width={browser.width}
          height={browser.height}
          // hidden below 768 when the phone is shown: smallest WebP there
          sizes={mobile ? '(max-width: 767px) 1px, (max-width: 1023px) 100vw, 1080px' : '(max-width: 1023px) 100vw, 1200px'}
          priority
        />
      </div>
      {mobile && (
        <div className={styles.phone}>
          <MobileFrame
            src={mobile.src}
            alt={mobile.alt}
            width={mobile.width}
            height={mobile.height}
            // the phone is the LCP image on mobile (browser frame hidden there)
            priority
            className={styles.phoneFrame}
          />
        </div>
      )}
    </div>
  )
}
