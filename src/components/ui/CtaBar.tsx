import { cx } from '../../lib/cx'
import { Button } from './Button'
import styles from './CtaBar.module.css'

export interface CtaBarProps {
  /** Body/18 text, e.g. `비슷한 사이트가 필요하신가요? 사례를 보고 편하게 물어보세요` */
  text: string
  /** Primary + arrow button. */
  cta: { label: string; to: string }
  className?: string
}

/** Figma Bento CTA bar: accent-soft bg, radius 16, padding 28 32, row (mobile column, button 100%). */
export function CtaBar({ text, cta, className }: CtaBarProps) {
  return (
    <div className={cx(styles.bar, className)}>
      <p className="t-body-18">{text}</p>
      <Button to={cta.to} arrow fullWidth="mobile">
        {cta.label}
      </Button>
    </div>
  )
}
