import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './styles/tokens.css'
import './styles/base.css'
import './styles/typography.css'
import App from './App'

// basename strips the trailing slash of BASE_URL ('/outsource-portfolio/' -> '/outsource-portfolio')
// Web fonts load as a separate CSS chunk (364 unicode-range faces) only after the page has loaded
// and painted (load event + 1s), so they never compete with the first paint or the
// hero image. The prerendered text paints at once in the fallback stack, then swaps (font-display: swap).
const loadFonts = () => setTimeout(() => void import('./styles/fonts.css'), 1000)
if (document.readyState === 'complete') loadFonts()
else window.addEventListener('load', loadFonts, { once: true })

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')
const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Pages built by scripts/prerender-meta.mjs carry static markup for one path (data-path).
// Hydrate it when the URL is that path; otherwise (404.html fallback to another route) render fresh.
const normalize = (p: string) => p.replace(/\/?$/, '/')
if (root.dataset.path && normalize(root.dataset.path) === normalize(window.location.pathname)) {
  hydrateRoot(root, app)
} else {
  root.textContent = ''
  createRoot(root).render(app)
}
