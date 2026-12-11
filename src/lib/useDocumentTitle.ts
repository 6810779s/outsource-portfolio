import { useEffect } from 'react'

export const SITE_TITLE = 'EUN STUDIO'

/** Sets `document.title` to `"{title} | EUN STUDIO"` (or the default site title when empty). */
export function useDocumentTitle(title?: string): void {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_TITLE}` : `${SITE_TITLE} | 프론트엔드 중심 풀스택 개발자`
  }, [title])
}
