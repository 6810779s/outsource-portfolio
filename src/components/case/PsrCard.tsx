import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import styles from './PsrCard.module.css'

export interface PsrCardProps {
  /** Card kind. `result` uses the accent-soft background and an accent label. */
  kind: 'problem' | 'solution' | 'result'
  /** Heading/20. Pass a node with <br /> for the 2-line titles (Case 04 RESULT, Case 06 SOLUTION). */
  title: ReactNode
  /** Body/16 (text color). */
  body: ReactNode
  as?: 'li' | 'div'
  className?: string
}

const LABEL: Record<PsrCardProps['kind'], string> = {
  problem: 'Problem',
  solution: 'Solution',
  result: 'Result',
}

/** Problem / Solution / Result card. Padding 32, gap 16, radius 16, 1px border. */
export function PsrCard({ kind, title, body, as: El = 'li', className }: PsrCardProps) {
  return (
    <El className={cx(styles.card, kind === 'result' && styles.result, className)}>
      <p className={cx('t-label-12', styles.label)}>{LABEL[kind]}</p>
      <h3 className="t-heading-20">{title}</h3>
      <p className="t-body-16">{body}</p>
    </El>
  )
}
