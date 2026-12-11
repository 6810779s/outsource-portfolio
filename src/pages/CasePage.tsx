/*
 * PLACEHOLDER (Engineer A). Shows the case template (spec 3.1) wired to the shared
 * components with Case 01 text from docs/design-spec.md as demo data.
 * TODO(Engineer B): replace DEMO with the case from src/content/cases.ts looked up by `slug`,
 * render <NotFoundPage /> for unknown slugs, and set the page title from the case.
 */
import { useParams } from 'react-router'
import { CoverVisual } from '../components/case/CoverVisual'
import { CtaBlock } from '../components/case/CtaBlock'
import { KeyScreen } from '../components/case/KeyScreen'
import { BulletList, OverviewTable } from '../components/case/OverviewTable'
import { PsrCard } from '../components/case/PsrCard'
import { TechPoint } from '../components/case/TechPoint'
import { Section } from '../components/layout/Section'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TagList } from '../components/ui/Tag'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import styles from './CasePage.module.css'

const DEMO = {
  eyebrow: 'CASE 01 | 비영리 단체',
  title: 'Bibles for Korea 홈페이지, 블로그',
  summary:
    '운영진이 개발자 없이 직접 글과 자료를 올리는 비영리 단체 홈페이지를 혼자 만들고, 오픈 후 2025년까지 개선을 이어갔습니다.',
  tags: ['홈페이지', '블로그 + 관리자 CMS', '1인 개발'],
}

export function CasePage() {
  const { slug } = useParams()
  useDocumentTitle(DEMO.title)

  return (
    <article aria-labelledby="case-title" data-slug={slug}>
      {/* 1. Cover */}
      <Section id="cover" labelledBy="case-title" spacing="none" className={styles.cover}>
        <div className={styles.coverHead}>
          <p className="t-label-12 c-accent">{DEMO.eyebrow}</p>
          <h1 id="case-title" className="t-display-hero">
            {DEMO.title}
          </h1>
          <p className={`t-body-lead c-muted ${styles.summary}`}>{DEMO.summary}</p>
          <TagList items={DEMO.tags} firstAccent label="프로젝트 분류" />
        </div>
        <CoverVisual
          browser={{
            url: 'www.biblesforkorea.org',
            src: 'case01-cover-desktop.jpg',
            alt: `${DEMO.title} 메인 화면`,
            width: 2159,
            height: 1342,
          }}
          mobile={{ src: 'case01-cover-mobile.png', alt: `${DEMO.title} 모바일 메인 화면`, width: 559, height: 1173 }}
        />
      </Section>

      {/* 2. Overview table */}
      <Section id="overview" labelledBy={null}>
        <h2 className="sr-only">프로젝트 개요</h2>
        <OverviewTable
          rows={[
            { label: '고객 유형', content: '비영리 단체 (성경, 도서 자료 배포)' },
            { label: '내 역할과 담당 범위', content: <BulletList items={['공개 화면: 홈, 단체 소개(연혁 더보기), 성경 소개, 소책자 다운로드, 후원, 404 페이지']} /> },
            { label: '기술 스택', content: <TagList items={['React', 'TypeScript', 'SCSS']} label="기술 스택" /> },
            {
              label: '라이브 링크',
              content: (
                <a href="https://www.biblesforkorea.org" target="_blank" rel="noopener noreferrer">
                  https://www.biblesforkorea.org
                </a>
              ),
            },
          ]}
        />
      </Section>

      {/* 3. Problem / Solution / Result */}
      <Section id="psr" labelledBy={null}>
        <h2 className="sr-only">문제, 해결, 결과</h2>
        <ul className={styles.psr}>
          <PsrCard kind="problem" title="글 올릴 때마다 개발자를 부를 수는 없었습니다" body="TODO(Engineer B)" />
          <PsrCard kind="solution" title="운영진이 직접 쓰는 홈페이지와 관리자 페이지" body="TODO(Engineer B)" />
          <PsrCard kind="result" title="지금도 운영 중, 2025년까지 개선" body="TODO(Engineer B)" />
        </ul>
      </Section>

      {/* 4. Key screens */}
      <Section id="screens">
        <SectionHeading titleId="screens-title" eyebrow="Key screens" title="주요 화면" width="narrow" />
        <div className={styles.screens}>
          <KeyScreen
            caption="블로그 목록 — 카테고리를 고르고 검색하면 원하는 글만 모아 봅니다"
            browser={{
              url: 'www.biblesforkorea.org/blog',
              src: 'case01-key-main.jpg',
              alt: '블로그 목록 화면',
              width: 2396,
              height: 1495,
            }}
          />
          <div className={styles.screenGrid}>
            <KeyScreen
              caption="소책자 — 동의 확인 창을 거쳐 PDF, EPUB를 바로 내려받습니다"
              browser={{ url: 'www.biblesforkorea.org/books', src: 'case01-key-1.jpg', alt: '소책자 화면', width: 1156, height: 718 }}
            />
            <KeyScreen
              caption="성경 소개 — 스터디 바이블 소개와 주문 버튼"
              browser={{ url: 'www.biblesforkorea.org/free-bible', src: 'case01-key-2.jpg', alt: '성경 소개 화면', width: 1156, height: 718 }}
            />
          </div>
        </div>
      </Section>

      {/* 5. Tech points */}
      <Section id="tech">
        <SectionHeading titleId="tech-title" eyebrow="Tech points" title="이렇게 만들었습니다" width="narrow" />
        <ul className={styles.tech}>
          <TechPoint number="01" title="개발자 없이 글을 올리는 관리자 페이지" body="TODO(Engineer B)" />
          <TechPoint number="02" title="공유하면 예쁘게 보이는 글" body="TODO(Engineer B)" />
          <TechPoint number="03" title="오래 쓸 수 있게 정리한 코드" body="TODO(Engineer B)" />
        </ul>
      </Section>

      {/* 6. CTA + 7. Footnote */}
      <Section id="case-cta" labelledBy="case-cta-title">
        <CtaBlock
          titleId="case-cta-title"
          title="직접 글을 올리고 고칠 수 있는 홈페이지가 필요하신가요?"
          subtitle="만들고 싶은 것을 한두 줄로 보내 주세요."
        />
        <p className={`t-caption-12 c-muted ${styles.footnote}`}>근거: TODO(Engineer B)</p>
      </Section>
    </article>
  )
}
