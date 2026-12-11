import { Link } from 'react-router'
import { cx } from '../../lib/cx'
import { Img } from './Img'
import { Tag } from './Tag'
import styles from './BentoCard.module.css'

export interface BentoCardProps {
  /** Case detail route, e.g. `/work/nonprofit`. The whole card is the link. */
  to: string
  /** Screen image in `public/assets/`. */
  image: { src: string; alt: string; width: number; height: number }
  /** Category tag (Accent), e.g. `홈페이지, CMS`. */
  category: string
  title: string
  description: string
  /** Meta line: `${metaLeft} | ${metaRight}` (Caption/13 Medium muted). */
  metaLeft: string
  metaRight: string
  /**
   * Figma ProjectCard size.
   * - `L`: desktop L (720 col: title Display/32, desc Body/18, body padding 32) -> mobile M.
   * - `M`: desktop M (title Heading/24, desc Body/16, padding 24) -> mobile S (Heading/20, Body/14, gap 8).
   * - `S`: S at every width.
   * Tablet (768-1023) renders L as M.
   */
  size?: 'L' | 'M' | 'S'
  /** Mobile-only override: Figma mobile list renders the first two cards as M even if desktop is M. */
  mobileSize?: 'M' | 'S'
  /**
   * Image grows to fill the remaining card height (desktop bento M cards in 671px rows).
   * Otherwise the image box is a fixed 16:10.
   */
  fillImage?: boolean
  /** Heading level for the title. Default `h3`. */
  level?: 'h2' | 'h3'
  /** `sizes` for the responsive image (rendered width per breakpoint). */
  sizes?: string
  className?: string
}

/** Figma ProjectCard (9:63) used in the Work bento grid. Whole card is a <Link>. */
export function BentoCard({
  to,
  image,
  category,
  title,
  description,
  metaLeft,
  metaRight,
  size = 'M',
  mobileSize,
  fillImage = false,
  level: H = 'h3',
  sizes,
  className,
}: BentoCardProps) {
  const mobile = mobileSize ?? (size === 'L' ? 'M' : 'S')
  return (
    <Link
      to={to}
      className={cx(
        styles.card,
        styles[`size${size}`],
        styles[`mobile${mobile}`],
        fillImage && styles.fill,
        className,
      )}
    >
      <div className={styles.media}>
        <Img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          className={styles.img}
        />
      </div>
      <div className={styles.body}>
        <Tag variant="accent" className={styles.tag}>
          {category}
        </Tag>
        <H className={styles.title}>{title}</H>
        <p className={styles.desc}>{description}</p>
        <p className={styles.meta}>
          {metaLeft} <span className={styles.metaSep}>|</span> {metaRight}
        </p>
        <span className={styles.more} aria-hidden="true">
          자세히 보기 <span className={styles.moreArrow}>→</span>
        </span>
      </div>
    </Link>
  )
}
