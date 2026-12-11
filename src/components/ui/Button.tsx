import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cx } from '../../lib/cx'
import styles from './Button.module.css'

interface ButtonBaseProps {
  children: ReactNode
  /** Figma CTAButton variant. Default `primary`. */
  variant?: 'primary' | 'secondary'
  /** Show the trailing `→` glyph (Figma "Show arrow"). */
  arrow?: boolean
  /** `true` = always 100% width, `'mobile'` = 100% width below 768px only. */
  fullWidth?: boolean | 'mobile'
  className?: string
  'aria-label'?: string
}

interface ButtonRouteProps extends ButtonBaseProps {
  /** In-app route, may include a hash: `/`, `/#contact`, `/work/nonprofit`. Rendered as <Link>. */
  to: string
  href?: never
  external?: never
}

interface ButtonHrefProps extends ButtonBaseProps {
  /** Plain URL: `mailto:`, `https://...`. Rendered as <a>. */
  href: string
  to?: never
  /** Open in a new tab with rel="noopener noreferrer". */
  external?: boolean
}

export type ButtonProps = ButtonRouteProps | ButtonHrefProps

/** Figma CTAButton (9:16). Always a link (`<a>`), never a <button>. */
export function Button(props: ButtonProps) {
  const { children, variant = 'primary', arrow, fullWidth, className } = props
  const cls = cx(
    styles.button,
    styles[variant],
    fullWidth === true && styles.full,
    fullWidth === 'mobile' && styles.fullMobile,
    className,
  )
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      )}
    </>
  )

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={cls} aria-label={props['aria-label']}>
        {content}
      </Link>
    )
  }
  const { href, external } = props as ButtonHrefProps
  return (
    <a
      href={href}
      className={cls}
      aria-label={props['aria-label']}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  )
}
