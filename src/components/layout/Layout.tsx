import { Outlet } from 'react-router'
import { Footer } from './Footer'
import { Header } from './Header'
import { MobileCta } from './MobileCta'
import { ScrollToTop } from './ScrollToTop'
import { SkipLink } from './SkipLink'

/** App shell: skip link, header, <main id="main">, footer. Pages render into <Outlet>. */
export function Layout() {
  return (
    <>
      <ScrollToTop />
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <Outlet />
      </main>
      <Footer />
      <MobileCta />
    </>
  )
}
