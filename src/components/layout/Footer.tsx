import { Container } from './Container'
import styles from './Footer.module.css'

export interface FooterProps {
  /** Default: `© 2026 EUN STUDIO | 프론트엔드 중심 풀스택 개발자` (lead decision: brand instead of the Figma name). */
  text?: string
}

/** Figma Footer: border-top 1px, padding-top 24, Caption/12 muted. 48px below the last block. */
export function Footer({ text = '© 2026 EUN STUDIO | 프론트엔드 중심 풀스택 개발자' }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <Container>
        <p className={styles.line}>{text}</p>
      </Container>
    </footer>
  )
}
