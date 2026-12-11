/*
 * PLACEHOLDER (Engineer A). Engineer B replaces each section with the real
 * implementation fed by src/content/overview.ts. Section ids/anchors are final:
 * #work, #process, #services, #stack, #trust, #contact (Header links to them).
 * Text below is verbatim from docs/design-spec.md only so the shell is not empty.
 */
import { Section } from '../components/layout/Section'
import { BentoCard } from '../components/ui/BentoCard'
import { BrowserFrame } from '../components/ui/BrowserFrame'
import { Button } from '../components/ui/Button'
import { CtaBar } from '../components/ui/CtaBar'
import { MetricTile } from '../components/ui/MetricTile'
import { MobileFrame } from '../components/ui/MobileFrame'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Tag } from '../components/ui/Tag'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import styles from './OverviewPage.module.css'

export function OverviewPage() {
  useDocumentTitle()
  return (
    <>
      {/* Hero (Figma 14:3 / 15:194) */}
      <Section id="hero" labelledBy="hero-title" spacing="none" className={styles.hero}>
        <div className={styles.heroRow}>
          <div className={styles.heroText}>
            <Tag variant="accent">프론트엔드 중심 풀스택 개발자</Tag>
            <h1 id="hero-title" className="t-display-hero">
              홈페이지부터
              <br />
              관리자 페이지까지,
              <br />한 사람이 끝까지
              <br />
              만듭니다
            </h1>
            <div className={styles.heroCtas}>
              <Button to="/#contact" arrow fullWidth="mobile">
                프로젝트 상담하기
              </Button>
              <Button to="/#work" variant="secondary" fullWidth="mobile">
                작업 사례 보기
              </Button>
            </div>
          </div>
          <BrowserFrame
            className={styles.heroBrowser}
            url="biblesforkorea.org"
            src="case01-cover-desktop.jpg"
            alt="비영리 단체 홈페이지 메인 화면"
            width={2159}
            height={1342}
            priority
          />
          <div className={styles.heroPhone}>
            <MobileFrame src="case01-cover-mobile.png" alt="비영리 단체 홈페이지 모바일 메인 화면" displayWidth={257} />
          </div>
        </div>
        <ul className={styles.metrics}>
          <MetricTile value="3" unit="년+" label="실무 개발 경력" note="IT 기업 2곳, 심리연구 기업 1곳, 프리랜서" />
          {/* TODO(Engineer B): remaining tiles from content */}
        </ul>
      </Section>

      <Section id="work">
        <SectionHeading titleId="work-title" eyebrow="Selected Work" title="대표 작업" />
        <div className={styles.body}>
          <BentoCard
            to="/work/nonprofit"
            size="L"
            image={{ src: 'case01-key-main.jpg', alt: '블로그 목록 화면', width: 2396, height: 1495 }}
            category="홈페이지, CMS"
            title="비영리 단체 홈페이지, CMS"
            description="운영진이 직접 글을 올리는 홈페이지를 혼자 만들었습니다"
            metaLeft="2022.10–2025.01 | 운영 중"
            metaRight="외주 | 프론트엔드 1인"
          />
          {/* TODO(Engineer B): bento grid from content */}
          <CtaBar
            text="비슷한 사이트가 필요하신가요? 사례를 보고 편하게 물어보세요"
            cta={{ label: '프로젝트 상담하기', to: '/#contact' }}
          />
        </div>
      </Section>

      <Section id="process">
        <SectionHeading titleId="process-title" eyebrow="Process" title="진행 과정" />
        {/* TODO(Engineer B): <ol> of <ProcessStep> */}
      </Section>

      <Section id="services">
        <SectionHeading titleId="services-title" eyebrow="Services" title="이런 작업을 맡습니다" />
        {/* TODO(Engineer B): promo badge + <ul> of <ServiceCard> + note */}
      </Section>

      <Section id="stack">
        <SectionHeading titleId="stack-title" eyebrow="Tech Stack" title="화면과 서버를 함께 다룹니다" />
        {/* TODO(Engineer B): <ul> of <StackCard> */}
      </Section>

      <Section id="trust">
        <SectionHeading titleId="trust-title" eyebrow="Track Record" title="확인할 수 있는 기록" />
        {/* TODO(Engineer B): <MetricTile> x3 + <InfoCard> x3 */}
      </Section>

      <Section id="contact" labelledBy="contact-title">
        {/* TODO(Engineer B): dark Contact card (spec 1.8) */}
        <h2 id="contact-title" className="t-display-section">
          Contact
        </h2>
      </Section>
    </>
  )
}
