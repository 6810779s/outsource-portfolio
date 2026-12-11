import { cx } from '../../lib/cx'
import { Button } from '../ui/Button'
import styles from './CtaBlock.module.css'

export interface CtaBlockProps {
  /** Display/32 white. */
  title: string
  /** Body/18, white 70%. */
  subtitle: string
  /** Button label, default `비슷한 프로젝트 상담하기` (same on every case). */
  ctaLabel?: string
  /** Button target, default Overview contact anchor `/#contact`. */
  ctaTo?: string
  /** id for the title (for aria-labelledby on the parent section). */
  titleId?: string
  className?: string
}

/** Case CTA block: dark #18181B, radius 24, padding 64, gap 24. Button full-width on mobile. */
export function CtaBlock({
  title,
  subtitle,
  ctaLabel = '비슷한 프로젝트 상담하기',
  ctaTo = '/#contact',
  titleId,
  className,
}: CtaBlockProps) {
  return (
    <div className={cx(styles.block, className)} data-cta-zone>
      <h2 id={titleId} className="t-display-32">
        {title}
      </h2>
      <p className={cx('t-body-lead', styles.sub)}>{subtitle}</p>
      <div>
        <Button to={ctaTo} arrow fullWidth="mobile">
          {ctaLabel}
        </Button>
      </div>
    </div>
  )
}
