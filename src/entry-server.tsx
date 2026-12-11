/**
 * Build-time render (static HTML for `/` and every `/work/<slug>/`), used by
 * scripts/prerender-meta.mjs after `vite build --ssr`. Not shipped to the browser.
 * The browser hydrates this markup in main.tsx, so first paint does not wait for JS.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'

export { cases } from './content/cases'
export { caseCanonical, site } from './content/site'

/** `url` is the full path including the base, e.g. `/outsource-portfolio/work/team-balancer/`. */
export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url} basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
