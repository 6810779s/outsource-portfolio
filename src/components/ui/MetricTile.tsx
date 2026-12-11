import { Link } from 'react-router'
import { cx } from '../../lib/cx'
import styles from './MetricTile.module.css'

export interface MetricTileProps {
  /** Number value (Inter Bold 48 accent), e.g. `3`. Use either `value` or `textValue`. */
  value?: string
  /** Unit after the number (Noto Bold 24 accent), e.g. `년+`, `건`, `인 전담`. */
  unit?: string
  /** Text value variant (Noto Bold 44 accent), e.g. `운영 중`, `한/영/라오스어`. */
  textValue?: string
  /** Label (Body/16-Strong). */
  label: string
  /** Evidence line (Caption/12 muted). */
  note?: string
  /** Make the note a link (new tab), e.g. https://www.biblesforkorea.org */
  noteHref?: string
  /** Make the note an in-app link (same tab), e.g. a case page. */
  noteTo?: string
  as?: 'li' | 'div'
  className?: string
}

/** Figma MetricTile (9:64). Surface card with shadow-less border, radius 16, padding 24, gap 8. */
export function MetricTile({ value, unit, textValue, label, note, noteHref, noteTo, as: El = 'li', className }: MetricTileProps) {
  return (
    <El className={cx(styles.tile, className)}>
      <p className={styles.valueRow}>
        {textValue ? (
          <span className={styles.textValue}>{textValue}</span>
        ) : (
          <>
            <span className="t-metric-48">{value}</span>
            {unit && <span className={styles.unit}>{unit}</span>}
          </>
        )}
      </p>
      <p className="t-body-16-strong">{label}</p>
      {note &&
        (noteTo ? (
          <Link className={cx('t-caption-12', 'c-muted', styles.noteLink)} to={noteTo}>
            {note}
          </Link>
        ) : noteHref ? (
          <a className={cx('t-caption-12', 'c-muted', styles.noteLink)} href={noteHref} target="_blank" rel="noopener noreferrer">
            {note}
          </a>
        ) : (
          <p className={cx('t-caption-12', 'c-muted')}>{note}</p>
        ))}
    </El>
  )
}
