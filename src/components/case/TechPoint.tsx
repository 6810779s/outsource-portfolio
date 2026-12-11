import { cx } from '../../lib/cx'
import styles from './TechPoint.module.css'

export interface TechPointProps {
  /** `01`, `02`, `03` (Inter Bold 28 accent). */
  number: string
  title: string
  body: string
  as?: 'li' | 'div'
  className?: string
}

/** Case "Tech points" item: 2px top rule (--color-text), padding-top 24, gap 12. */
export function TechPoint({ number, title, body, as: El = 'li', className }: TechPointProps) {
  return (
    <El className={cx(styles.point, className)}>
      <p className={cx('t-number-28', 'c-accent')} aria-hidden="true">
        {number}
      </p>
      <h3 className="t-heading-20">{title}</h3>
      <p className={cx('t-body-16', 'c-muted')}>{body}</p>
    </El>
  )
}
