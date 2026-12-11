import styles from './SkipLink.module.css'

/** First focusable element on every page: jumps to <main id="main">. */
export function SkipLink() {
  return (
    <a className={styles.skip} href="#main">
      본문으로 건너뛰기
    </a>
  )
}
