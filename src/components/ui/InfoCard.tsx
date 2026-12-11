import { cx } from '../../lib/cx'
import styles from './InfoCard.module.css'

export interface InfoCardProps {
  title: string
  body: string
  as?: 'li' | 'div'
  className?: string
}

/** Figma Trust List card: title Heading/20 + body Body/16 muted. Padding 28 (mobile 24), gap 12. */
export function InfoCard({ title, body, as: El = 'li', className }: InfoCardProps) {
  return (
    <El className={cx(styles.card, className)}>
      <h3 className="t-heading-20">{title}</h3>
      <p className={cx('t-body-16', 'c-muted')}>{body}</p>
    </El>
  )
}
