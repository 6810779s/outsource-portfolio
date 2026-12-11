import { Section } from '../components/layout/Section'
import { Button } from '../components/ui/Button'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('페이지를 찾을 수 없습니다')
  return (
    <Section id="not-found" spacing="default">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 24 }}>
        <h1 id="not-found-title" className="t-display-section">
          페이지를 찾을 수 없습니다
        </h1>
        <Button to="/" variant="secondary">
          처음으로
        </Button>
      </div>
    </Section>
  )
}
