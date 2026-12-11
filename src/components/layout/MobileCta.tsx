import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { overview } from '../../content/overview'
import styles from './MobileCta.module.css'

/**
 * Phone-only floating consult bar (design pass 2026-12-11, not in Figma).
 * Appears after the first screen and hides while a contact block (`[data-cta-zone]`) is on screen.
 */
export function MobileCta() {
  const [scrolled, setScrolled] = useState(false)
  const [inZone, setInZone] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const seen = new Set<Element>()
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target)
        else seen.delete(e.target)
      }
      setInZone(seen.size > 0)
    })
    const observe = () => document.querySelectorAll('[data-cta-zone]').forEach((el) => io.observe(el))
    observe()
    const mo = new MutationObserver(observe)
    mo.observe(document.getElementById('main') ?? document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
      mo.disconnect()
    }
  }, [])

  const { remaining } = overview.services.promo
  const visible = scrolled && !inZone

  return (
    <div className={styles.bar} data-visible={visible || undefined} aria-hidden={!visible}>
      <div className={styles.text}>
        <strong>어떤 사이트가 필요하세요?</strong>
        {remaining > 0 && <span>오픈 특가 남은 자리 {remaining}건</span>}
      </div>
      <Link to="/#contact" className={styles.button} tabIndex={visible ? 0 : -1}>
        상담하기 <span aria-hidden="true">→</span>
      </Link>
    </div>
  )
}
