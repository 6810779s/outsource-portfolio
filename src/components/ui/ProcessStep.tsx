import { cx } from '../../lib/cx'
import styles from './ProcessStep.module.css'

export interface ProcessStepProps {
  /** `01` ... `05` */
  number: string
  title: string
  description: string
  /** Value in the deliverable box (label `산출물` is fixed). */
  deliverable: string
  /** Rendered element; use `li` inside an <ol>. Default `li`. */
  as?: 'li' | 'div'
  className?: string
}

/** Figma ProcessStep (9:74). Surface card, number + title Heading/20, description Body/14 muted, deliverable box. */
export function ProcessStep({ number, title, description, deliverable, as: El = 'li', className }: ProcessStepProps) {
  return (
    <El className={cx(styles.step, className)}>
      <p className={styles.num} aria-hidden="true">
        {number}
      </p>
      <h3 className="t-heading-20">
        <span className="sr-only">{number}단계, </span>
        {title}
      </h3>
      <p className={cx('t-body-14', 'c-muted', styles.desc)}>{description}</p>
      <div className={styles.deliverable}>
        <p className={cx('t-caption-12', 'c-muted', styles.delivLabel)}>산출물</p>
        <ul className={styles.chips}>
          {deliverable.split(/\s*\|\s*/).map((d) => (
            <li key={d} className={cx('t-caption-13', styles.chip)}>
              {d}
            </li>
          ))}
        </ul>
      </div>
    </El>
  )
}
