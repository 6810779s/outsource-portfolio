import type { ElementType, ReactNode } from 'react'
import { cx } from '../../lib/cx'
import styles from './Card.module.css'

export interface CardProps {
  children: ReactNode
  /** `surface` = white + 1px border (default), `soft` = accent-soft bg (RESULT, Bento CTA). */
  tone?: 'surface' | 'soft'
  /** Add Shadow/Card. Most Figma cards have no shadow (ProjectCard, MetricTile, BrowserFrame do). */
  shadow?: boolean
  /** Inner padding preset (px). Desktop value, mobile drops to 24 for 28/32/40. Default 24. */
  padding?: 0 | 24 | 28 | 32 | 40
  /** Vertical gap between children (px). Default 12. */
  gap?: 8 | 12 | 16 | 20
  /** Border radius (px). Default 16. */
  radius?: 12 | 16
  as?: ElementType
  className?: string
}

/** Generic Figma card shell: surface, 1px border, radius 16, flex column. */
export function Card({
  children,
  tone = 'surface',
  shadow = false,
  padding = 24,
  gap = 12,
  radius = 16,
  as: Tag = 'div',
  className,
}: CardProps) {
  return (
    <Tag
      className={cx(
        styles.card,
        styles[tone],
        shadow && styles.shadow,
        styles[`p${padding}`],
        styles[`g${gap}`],
        radius === 12 && styles.r12,
        className,
      )}
    >
      {children}
    </Tag>
  )
}
