import { cx } from '../../lib/cx'
import { TagList } from '../ui/Tag'
import styles from './TextCard.module.css'

export interface TextCardProps {
  eyebrow: string
  title: string
  body: string
  tags?: string[]
  className?: string
}

/**
 * Image-less key screen card (Case 05 Grid B2 "Component docs").
 * Surface, 1px border, radius 12, padding 40 48, vertically centered, gap 16, Shadow/Card.
 * Fills the KeyScreen slot height so it lines up with the BrowserFrame next to it.
 */
export function TextCard({ eyebrow, title, body, tags, className }: TextCardProps) {
  return (
    <div className={cx(styles.card, className)}>
      <p className={cx('t-label-12', 'c-accent')}>{eyebrow}</p>
      <h3 className="t-heading-20">{title}</h3>
      <p className={cx('t-body-16', 'c-muted')}>{body}</p>
      {tags && tags.length > 0 && <TagList items={tags} />}
    </div>
  )
}
