import { useEffect } from 'react'
import { useLocation } from 'react-router'

/**
 * On every navigation:
 * - with a hash (`/#contact`): scroll to that element once it is rendered
 * - without a hash: scroll to the top (new page)
 * Renders nothing. Mounted once in <Layout>.
 */
export function ScrollToTop() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      let tries = 0
      let raf = 0
      const tryScroll = () => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ block: 'start' })
          return
        }
        if (tries++ < 20) raf = requestAnimationFrame(tryScroll)
      }
      tryScroll()
      return () => cancelAnimationFrame(raf)
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    return undefined
  }, [pathname, hash, key])

  return null
}
