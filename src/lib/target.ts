import type { Target } from '../content/types'

/** Props for <Button> / router links produced from a content `Target`. */
export type TargetProps = { to: string; href?: never; external?: never } | { href: string; to?: never; external?: boolean }

/** In-app path for a case detail page. */
export function casePath(slug: string): string {
  return `/work/${slug}/`
}

/** In-app path for an Overview section anchor (works from any page). */
export function sectionPath(id: string): string {
  return `/#${id}`
}

/**
 * Map a content `Target` to link props:
 *   <Button {...targetProps(cta.target)} variant={cta.variant} arrow={cta.arrow}>{cta.label}</Button>
 * section -> `/#id`, home -> `/`, case -> `/work/slug/` (router links);
 * external -> new tab; mailto -> `mailto:` with an encoded subject.
 */
export function targetProps(target: Target): TargetProps {
  switch (target.type) {
    case 'section':
      return { to: sectionPath(target.id) }
    case 'home':
      return { to: '/' }
    case 'case':
      return { to: casePath(target.slug) }
    case 'external':
      return { href: target.url, external: true }
    case 'mailto':
      return {
        href: `mailto:${target.email}${target.subject ? `?subject=${encodeURIComponent(target.subject)}` : ''}`,
      }
  }
}
