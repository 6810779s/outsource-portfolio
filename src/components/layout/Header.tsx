import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Button } from '../ui/Button'
import { Container } from './Container'
import styles from './Header.module.css'

export interface HeaderNavItem {
  label: string
  /** Router path, usually an Overview anchor (`/#work`) so it works from case pages too. */
  to: string
}

export interface HeaderProps {
  brand?: string
  brandSub?: string
  nav?: HeaderNavItem[]
  /** CTA router path. Default `/#contact`. */
  ctaTo?: string
  /** Desktop/tablet CTA label (Figma `상담 요청하기`). */
  ctaLabel?: string
  /** Mobile CTA label (Figma `문의`). */
  ctaLabelMobile?: string
}

const DEFAULT_NAV: HeaderNavItem[] = [
  { label: '작업 사례', to: '/#work' },
  { label: '진행 과정', to: '/#process' },
  { label: '서비스', to: '/#services' },
  { label: '문의', to: '/#contact' },
]

/**
 * Site header (Figma Nav in Hero): brand left, anchors center (>= 900px), Primary CTA right.
 * Sticky with a blurred background; a hairline border appears once the page scrolls (design pass 2026-12-11).
 * Mobile: one-line brand + compact `문의` button, no hamburger (none in Figma).
 * Brand text replaced with EUN STUDIO per brief.
 */
export function Header({
  brand = 'EUN STUDIO',
  brandSub = 'Web Developer',
  nav = DEFAULT_NAV,
  ctaTo = '/#contact',
  ctaLabel = '상담 요청하기',
  ctaLabelMobile = '문의',
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={styles.header} data-scrolled={scrolled || undefined}>
      <Container className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label={`${brand} 홈`}>
          <span className={styles.brandName}>{brand}</span>
          <span className={styles.brandSub}>{brandSub}</span>
        </Link>

        <nav className={styles.nav} aria-label="주요 메뉴">
          <ul className={styles.navList}>
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={styles.navLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Button to={ctaTo} className={styles.cta}>
          <span className={styles.ctaDesktop}>{ctaLabel}</span>
          <span className={styles.ctaMobile}>{ctaLabelMobile}</span>
        </Button>
      </Container>
    </header>
  )
}
