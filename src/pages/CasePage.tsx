/*
 * Case detail template (Figma 03 Case Studies, spec 3.1). One template for all six cases,
 * fed by src/content/cases.ts. Styling follows cases 01-03 (see docs/decisions.md).
 * The site header (brand, Overview anchors, `상담 요청하기`) comes from <Layout>.
 */
import { Fragment, type ReactNode } from 'react'
import { useParams } from 'react-router'
import { CoverVisual } from '../components/case/CoverVisual'
import { CtaBlock } from '../components/case/CtaBlock'
import { KeyScreen } from '../components/case/KeyScreen'
import { BulletList, OverviewTable } from '../components/case/OverviewTable'
import { PsrCard } from '../components/case/PsrCard'
import { TechPoint } from '../components/case/TechPoint'
import { TextCard } from '../components/case/TextCard'
import { Section } from '../components/layout/Section'
import { Img } from '../components/ui/Img'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TagList } from '../components/ui/Tag'
import { getCase } from '../content/cases'
import { mailtoHref } from '../content/site'
import type { CaseStudy, KeyScreen as KeyScreenContent, OverviewRow, PsrCard as PsrContent } from '../content/types'
import { cx } from '../lib/cx'
import { targetProps } from '../lib/target'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFoundPage } from './NotFoundPage'
import styles from './CasePage.module.css'

function lines(parts: string[]): ReactNode {
  return parts.map((p, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {p}
    </Fragment>
  ))
}

function rowContent(row: OverviewRow): ReactNode {
  switch (row.kind) {
    case 'text':
      return row.lines.map((l) => <p key={l}>{l}</p>)
    case 'list':
      return (
        <>
          {row.lead && <p className={styles.strong}>{row.lead}</p>}
          {row.groups.map((g, i) => (
            <div key={g.heading ?? i} className={styles.group}>
              {g.heading && <p className={styles.strong}>{g.heading}</p>}
              <BulletList items={g.items} />
            </div>
          ))}
        </>
      )
    case 'tags':
      return <TagList items={row.tags} label={row.label} />
    case 'links':
      return row.items.map((item) => {
        if (item.target && (item.target.type === 'external' || item.target.type === 'mailto')) {
          const href = item.target.type === 'external' ? item.target.url : mailtoHref(item.target.email, item.target.subject)
          return (
            <a key={item.text} href={href} {...(item.target.type === 'external' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              {item.text}
            </a>
          )
        }
        return (
          <p key={item.text} className={item.tone === 'accent' ? 'c-accent' : undefined}>
            {item.text}
          </p>
        )
      })
  }
}

const GRID_SIZES = '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 580px'

function Screen({ screen, sizes }: { screen: KeyScreenContent; sizes: string }) {
  switch (screen.kind) {
    case 'browser':
      return (
        <KeyScreen
          caption={screen.caption}
          browser={{ url: screen.url, ...screen.image }}
          sizes={sizes}
        />
      )
    case 'image':
      return (
        <KeyScreen caption={screen.caption}>
          <div className={styles.imageSlot}>
            <Img {...screen.image} sizes={sizes} className={styles.slotImg} />
          </div>
        </KeyScreen>
      )
    case 'text-card':
      return (
        <KeyScreen caption={screen.caption}>
          <TextCard eyebrow={screen.eyebrow} title={screen.title} body={screen.body} tags={screen.tags} />
        </KeyScreen>
      )
  }
}

function Psr({ kind, card }: { kind: 'problem' | 'solution' | 'result'; card: PsrContent }) {
  return <PsrCard kind={kind} title={lines(card.titleLines)} body={card.body} />
}

function CaseView({ c }: { c: CaseStudy }) {
  useDocumentTitle(c.title, c.seo.description)
  const cta = targetProps(c.cta.button.target)

  return (
    <article aria-labelledby="case-title" data-case={c.number}>
      {/* 1. Cover */}
      <Section id="cover" labelledBy="case-title" spacing="none" className={styles.cover}>
        <div className={styles.coverHead}>
          <p className="t-label-12 c-accent">{c.eyebrow}</p>
          <h1 id="case-title" className={cx('t-display-hero', styles.title)}>
            {c.title}
          </h1>
          <p className={cx('t-body-lead', 'c-muted', styles.summary)} style={{ maxWidth: c.summaryMaxWidth }}>
            {c.summary}
          </p>
          <TagList items={c.tags} firstAccent label="프로젝트 분류" />
        </div>
        <CoverVisual
          browser={{ url: c.cover.desktop.url, ...c.cover.desktop.image }}
          mobile={c.cover.mobile?.image}
          browserWidth={c.cover.desktop.frameWidth}
        />
      </Section>

      {/* 2. Overview table */}
      <Section id="overview" labelledBy={null}>
        <h2 className="sr-only">프로젝트 개요</h2>
        <OverviewTable rows={c.overview.map((row) => ({ label: row.label, content: rowContent(row) }))} />
      </Section>

      {/* 3. Problem / Solution / Result */}
      <Section id="psr" labelledBy={null}>
        <h2 className="sr-only">문제, 해결, 결과</h2>
        <ul className={styles.psr}>
          <Psr kind="problem" card={c.problem} />
          <Psr kind="solution" card={c.solution} />
          <Psr kind="result" card={c.result} />
        </ul>
      </Section>

      {/* 4. Key screens */}
      <Section id="screens">
        <SectionHeading titleId="screens-title" {...c.keyScreens.header} width="narrow" />
        <div className={styles.screens}>
          <Screen screen={c.keyScreens.main} sizes="(max-width: 1023px) 100vw, 1200px" />
          <div className={styles.screenGrid}>
            {c.keyScreens.grid.map((s) => (
              <Screen key={s.caption} screen={s} sizes={GRID_SIZES} />
            ))}
          </div>
        </div>
      </Section>

      {/* 5. Tech points */}
      <Section id="tech">
        <SectionHeading titleId="tech-title" {...c.techPoints.header} width="narrow" />
        <ul className={styles.tech}>
          {c.techPoints.items.map((t) => (
            <TechPoint key={t.number} number={t.number} title={t.title} body={t.body} />
          ))}
        </ul>
      </Section>

      {/* 6. CTA + 7. Footnote */}
      <Section id="case-cta" labelledBy="case-cta-title">
        <CtaBlock
          titleId="case-cta-title"
          title={c.cta.title}
          subtitle={c.cta.subtitle}
          ctaLabel={c.cta.button.label}
          ctaTo={cta.to ?? '/#contact'}
        />
        <p className={`t-caption-12 c-muted ${styles.footnote}`}>{c.footnote}</p>
      </Section>
    </article>
  )
}

export function CasePage() {
  const { slug = '' } = useParams()
  const c = getCase(slug)
  if (!c) return <NotFoundPage />
  return <CaseView key={c.slug} c={c} />
}
