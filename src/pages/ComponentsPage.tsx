/* Dev-only visual check of the shared components (route /dev/components, not built into production routes). */
import { KeyScreen } from '../components/case/KeyScreen'
import { TextCard } from '../components/case/TextCard'
import { Section } from '../components/layout/Section'
import { Button } from '../components/ui/Button'
import { InfoCard } from '../components/ui/InfoCard'
import { MetricTile } from '../components/ui/MetricTile'
import { ProcessStep } from '../components/ui/ProcessStep'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ServiceCard } from '../components/ui/ServiceCard'
import { StackCard } from '../components/ui/StackCard'
import { Tag } from '../components/ui/Tag'

const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginTop: 32 }

export function ComponentsPage() {
  return (
    <Section id="components" spacing="none">
      <SectionHeading titleId="components-title" eyebrow="Dev" title="Components" level="h1" description="개발용 확인 페이지" />
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 32 }}>
        <Button to="/#contact" arrow>프로젝트 상담하기</Button>
        <Button to="/#work" variant="secondary">작업 사례 보기</Button>
        <Tag>React</Tag>
        <Tag variant="accent">홈페이지, CMS</Tag>
      </div>
      <ol style={grid}>
        <ProcessStep number="01" title="상담" description="만들고 싶은 것, 예산, 오픈 날짜를 듣고 꼭 필요한 기능부터 범위를 정합니다." deliverable="범위 정리표, 견적서" />
      </ol>
      <ul style={grid}>
        <ServiceCard number="01" title="랜딩 페이지" description="서비스나 이벤트를 소개하는 한 페이지, PC와 모바일 대응" regularPrice="30만 원" salePrice="20만 원부터" duration="| 약 3일" related="관련 사례: 비영리 단체" />
        <StackCard title="Front" subtitle="화면" items={['React', 'Next.js', 'TypeScript']} />
        <MetricTile textValue="운영 중" label="지금도 라이브로 운영되는 사이트" note="biblesforkorea.org" noteHref="https://www.biblesforkorea.org" />
        <MetricTile value="1" unit="인 전담" label="기획 협의부터 화면, 서버, 관리자 페이지까지" note="기업 홈페이지 v1, v2" />
        <InfoCard title="공공기관 민원관리(VOC) 시스템" body="SI 기업의 10명 이상 개발팀에서 프론트엔드 개발자로 참여했습니다." />
      </ul>
      <div style={{ ...grid, gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
        <KeyScreen caption="휴대폰 화면 — 홈과 조건 검색을 휴대폰 크기에 맞춰 다시 배치">
          <img src={`${import.meta.env.BASE_URL}assets/case04-key-mobile-pair.jpg`} alt="휴대폰 화면" width={1160} height={826} style={{ borderRadius: 12, width: '100%' }} />
        </KeyScreen>
        <KeyScreen caption="공통 부품 문서 — 같은 부품을 문서로 남겨 새 화면에서 재사용">
          <TextCard eyebrow="Component docs" title="공통 부품 문서 (Storybook)" body="버튼, 칩, 표, 모달 같은 화면 부품을 Storybook에 문서로 정리했습니다." tags={['버튼', '칩', '표']} />
        </KeyScreen>
      </div>
    </Section>
  )
}
