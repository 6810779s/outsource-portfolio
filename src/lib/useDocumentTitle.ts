import { useEffect } from 'react'
import { site } from '../content/site'

export const SITE_TITLE = site.seo.siteName

/**
 * Sets `document.title` to `"{title} | EUN STUDIO"`, or `site.seo.title` when empty (matches index.html),
 * and the meta description (default `site.seo.description`) for in-app navigation.
 * Crawlers and link previews read the prerendered HTML instead (scripts/prerender-meta.mjs).
 */
export function useDocumentTitle(title?: string, description?: string): void {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_TITLE}` : site.seo.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description ?? site.seo.description)
  }, [title, description])
}
