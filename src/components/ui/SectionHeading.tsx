import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import styles from './SectionHeading.module.css'

export interface SectionHeadingProps {
  /** Small uppercase accent line (Label/12), e.g. `Selected Work`. */
  eyebrow: string
  /** Section title (Display/44, mobile 32). */
  title: ReactNode
  /** Optional description (Body/18 muted, mobile 16). Omit for `showDescription=false`. */
  description?: ReactNode
  /** id put on the title element; pair with <Section id> (`${id}-title`). */
  titleId?: string
  /** Heading level. Default `h2`. */
  level?: 'h1' | 'h2' | 'h3'
  /** `full` = 100% (Overview), `narrow` = max 720 (case pages). Default `full`. */
  width?: 'full' | 'narrow'
  className?: string
}

/** Figma SectionHeader (9:70): eyebrow / title / description, gap 16. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  titleId,
  level: H = 'h2',
  width = 'full',
  className,
}: SectionHeadingProps) {
  return (
    <header className={cx(styles.head, width === 'narrow' && styles.narrow, className)}>
      <p className={cx('t-label-12', styles.eyebrow)}>{eyebrow}</p>
      <H id={titleId} className="t-display-section">
        {title}
      </H>
      {description && <p className={cx('t-body-lead', 'c-muted')}>{description}</p>}
    </header>
  )
}
