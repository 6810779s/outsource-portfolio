import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import styles from './OverviewTable.module.css'

export interface OverviewRow {
  /** Left column label, e.g. `고객 유형`. */
  label: string
  /** Value. String or any node (BulletList, TagList, link, multiple <p>). */
  content: ReactNode
}

export interface OverviewTableProps {
  rows: OverviewRow[]
  /** Accessible name. Default `프로젝트 개요`. */
  label?: string
  className?: string
}

/**
 * Case Overview table: surface card, padding 40, rows padding 20 0 with 1px divider,
 * label column 200 (Caption/13 Medium muted), value Body/16 (multi-line gap 10).
 * Mobile: label stacked above value. Semantics: <dl>.
 */
export function OverviewTable({ rows, label = '프로젝트 개요', className }: OverviewTableProps) {
  return (
    <dl className={cx(styles.table, className)} aria-label={label}>
      {rows.map((row) => (
        <div key={row.label} className={styles.row}>
          <dt className={cx('t-caption-13', 'c-muted', styles.label)}>{row.label}</dt>
          <dd className={cx('t-body-16', styles.value)}>{row.content}</dd>
        </div>
      ))}
    </dl>
  )
}

export interface BulletListProps {
  items: ReactNode[]
  className?: string
}

/** `•` bullet list used inside OverviewTable values (Figma uses "•  " text bullets). */
export function BulletList({ items, className }: BulletListProps) {
  return (
    <ul className={cx(styles.bullets, className)}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}
