import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './styles/tokens.css'
import './styles/base.css'
import './styles/typography.css'
import App from './App'

// basename strips the trailing slash of BASE_URL ('/outsource-portfolio/' -> '/outsource-portfolio')
// Web fonts load as a separate, non-render-blocking CSS chunk (364 unicode-range faces).
// Text paints immediately in the fallback stack, then swaps (font-display: swap).
void import('./styles/fonts.css')

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
