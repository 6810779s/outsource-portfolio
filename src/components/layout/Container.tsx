import type { ElementType, ReactNode } from 'react'
import { cx } from '../../lib/cx'
import styles from './Container.module.css'

export interface ContainerProps {
  children: ReactNode
  /** Rendered element, default `div`. */
  as?: ElementType
  className?: string
}

/** Max 1200px content column, side gutter 120 (1440) -> fluid -> 20 (mobile). */
export function Container({ children, as: Tag = 'div', className }: ContainerProps) {
  return <Tag className={cx(styles.container, className)}>{children}</Tag>
}
