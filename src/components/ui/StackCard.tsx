import { cx } from '../../lib/cx'
import { TagList } from './Tag'
import styles from './StackCard.module.css'

export interface StackCardProps {
  /** English heading (Heading/20), e.g. `Front`. */
  title: string
  /** Korean sub label (Caption/13 Medium muted), e.g. `화면`. */
  subtitle: string
  /** Tech names, rendered as Default tags. */
  items: string[]
  as?: 'li' | 'div'
  className?: string
}

/** Figma Stack card: heading row (baseline, gap 8) + wrapping Default tags. */
export function StackCard({ title, subtitle, items, as: El = 'li', className }: StackCardProps) {
  return (
    <El className={cx(styles.card, className)}>
      <h3 className={styles.head}>
        <span className="t-heading-20">{title}</span>
        <span className={cx('t-caption-13', 'c-muted')}>{subtitle}</span>
      </h3>
      <TagList items={items} label={`${title} 기술`} />
    </El>
  )
}
