import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { Container } from './Container'
import styles from './Section.module.css'

export interface SectionProps {
  /** Anchor id (e.g. `work`, `process`). Also used for `aria-labelledby` = `${id}-title`. */
  id?: string
  /** Accessible name source. Defaults to `${id}-title` when `id` is set; pass `null` to skip. */
  labelledBy?: string | null
  /** Top spacing. `default` = section gap (120 / 96 / 72). `none` for the first block (hero, case cover). */
  spacing?: 'default' | 'none'
  /** Wrap children in <Container>. Default true. */
  contained?: boolean
  className?: string
  children: ReactNode
}

/** <section> with the page section gap and the 1200 container. */
export function Section({
  id,
  labelledBy,
  spacing = 'default',
  contained = true,
  className,
  children,
}: SectionProps) {
  const ariaLabelledBy = labelledBy === null ? undefined : (labelledBy ?? (id ? `${id}-title` : undefined))
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cx(styles.section, spacing === 'default' && styles.gap, className)}
    >
      {contained ? <Container>{children}</Container> : children}
    </section>
  )
}
