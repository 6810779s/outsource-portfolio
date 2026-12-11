/**
 * Build a URL for a file in `public/assets/` that works under the Vite `base`
 * (`/outsource-portfolio/` on GitHub Pages, `/outsource-portfolio/` in dev too).
 *
 *   asset('case01-cover-desktop.jpg') -> '/outsource-portfolio/assets/case01-cover-desktop.jpg'
 */
export function asset(file: string): string {
  return `${import.meta.env.BASE_URL}assets/${file.replace(/^\/+/, '')}`
}

/** Same as `asset` but for any file directly under `public/` (e.g. 'favicon.svg'). */
export function publicUrl(file: string): string {
  return `${import.meta.env.BASE_URL}${file.replace(/^\/+/, '')}`
}
