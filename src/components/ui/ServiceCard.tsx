import { cx } from '../../lib/cx'
import styles from './ServiceCard.module.css'

export interface ServiceCardProps {
  /** `01` ... `06` (Label/12 accent). */
  number: string
  title: string
  description: string
  /** Regular price shown struck through, e.g. `30만 원`. */
  regularPrice: string
  /** Launch-sale price (Body/16-Strong accent), e.g. `20만 원부터`. Omit when the sale is over. */
  salePrice?: string
  /** Duration text verbatim incl. leading `| `, e.g. `| 약 3일`. */
  duration: string
  /** Related cases line verbatim, e.g. `관련 사례: 비영리 단체`. */
  related?: string
  as?: 'li' | 'div'
  className?: string
}

/** Figma Service Card (Overview Services). Surface card, no shadow, padding 32 (mobile 24). */
export function ServiceCard({
  number,
  title,
  description,
  regularPrice,
  salePrice,
  duration,
  related,
  as: El = 'li',
  className,
}: ServiceCardProps) {
  return (
    <El className={cx(styles.card, className)}>
      <div className={styles.head}>
        <p className={cx('t-label-12', styles.num)}>{number}</p>
        <h3 className="t-heading-20">{title}</h3>
      </div>
      <p className={cx('t-body-16', 'c-muted', styles.desc)}>{description}</p>
      <p className={styles.price}>
        {salePrice ? (
          <>
            <span className="sr-only">정상가 </span>
            <s className={cx('t-caption-13', 'c-muted')}>{regularPrice}</s>
            <span className="sr-only">, 할인가 </span>
            <strong className={styles.amount}>{salePrice}</strong>
          </>
        ) : (
          <strong className={styles.amount}>{regularPrice}부터</strong>
        )}
        <span className={cx('t-caption-13', 'c-muted', styles.duration)}>
          <span className={styles.sep} aria-hidden="true">|</span>
          {duration.replace(/^\|\s*/, '')}
        </span>
      </p>
      {related ? <p className={cx('t-caption-13', 'c-muted', styles.related)}>{related}</p> : <span aria-hidden="true" />}
    </El>
  )
}
