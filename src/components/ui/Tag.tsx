import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import styles from './Tag.module.css'

export interface TagProps {
  children: ReactNode
  /** `default` = grey (placeholder bg, muted text), `accent` = blue soft bg, accent text. */
  variant?: 'default' | 'accent'
  /** Rendered element. Use `li` inside <TagList>. Default `span`. */
  as?: 'span' | 'li' | 'p'
  className?: string
}

/** Figma Tag (9:9). Static pill, not interactive. The dashed "[확인 필요]" variant is intentionally not implemented. */
export function Tag({ children, variant = 'default', as: El = 'span', className }: TagProps) {
  return <El className={cx(styles.tag, styles[variant], className)}>{children}</El>
}

export interface TagListProps {
  /** Tag labels. The first one can be accent via `firstAccent`. */
  items: string[]
  /** Render the first tag as Accent (case cover tags). */
  firstAccent?: boolean
  /** Accessible label for the list, e.g. "기술 스택". */
  label?: string
  className?: string
}

/** Wrapping row of tags, gap 8. Renders a <ul>. */
export function TagList({ items, firstAccent, label, className }: TagListProps) {
  return (
    <ul className={cx(styles.list, className)} aria-label={label}>
      {items.map((item, i) => (
        <Tag key={`${item}-${i}`} as="li" variant={firstAccent && i === 0 ? 'accent' : 'default'}>
          {item}
        </Tag>
      ))}
    </ul>
  )
}
