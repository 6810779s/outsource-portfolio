/*
 * Overview page (Figma 02 Overview: desktop 14:2, mobile 15:193).
 * Every string comes from src/content/overview.ts. Section ids are the header anchors:
 * #work, #process, #services, #stack, #contact.
 */
import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { Section } from '../components/layout/Section'
import { BentoCard } from '../components/ui/BentoCard'
import { BrowserFrame } from '../components/ui/BrowserFrame'
import { Button } from '../components/ui/Button'
import { CtaBar } from '../components/ui/CtaBar'
import { MetricTile } from '../components/ui/MetricTile'
import { MobileFrame } from '../components/ui/MobileFrame'
import { ProcessStep } from '../components/ui/ProcessStep'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ServiceCard } from '../components/ui/ServiceCard'
import { StackCard } from '../components/ui/StackCard'
import { Tag } from '../components/ui/Tag'
import { overview } from '../content/overview'
import { mailtoHref } from '../content/site'
import type { Metric, Target } from '../content/types'
import { cx } from '../lib/cx'
import { casePath, targetProps } from '../lib/target'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import styles from './OverviewPage.module.css'

/** The hero BrowserFrame is display:none below 768 but eager: let the browser pick the smallest WebP there. */
const HIDDEN_ON_MOBILE = '(max-width: 767px) 1px'

/** Desktop bento placement on a 4-track grid (464 | 112 | 112 | 464, gap 16 = Figma 720/464, 464/720, 592/592). */
const BENTO_AREA: Record<number, string> = {
  1: styles.r1Wide,
  2: styles.r1Narrow,
  3: styles.r2Narrow,
  4: styles.r2Wide,
  5: styles.r3Left,
  6: styles.r3Right,
}

function MetricItem({ metric, className }: { metric: Metric; className?: string }) {
  const t = metric.noteTarget
  const common = { label: metric.label, note: metric.note, className }
  const link =
    t?.type === 'external' ? { noteHref: t.url } : t?.type === 'case' ? { noteTo: casePath(t.slug) } : {}
  return metric.kind === 'text' ? (
    <MetricTile textValue={metric.value} {...common} {...link} />
  ) : (
    <MetricTile value={metric.value} unit={metric.unit} {...common} {...link} />
  )
}

function linkAttrs(target: Target) {
  if (target.type === 'mailto') return { href: mailtoHref(target.email, target.subject) }
  if (target.type === 'external') return { href: target.url, target: '_blank', rel: 'noopener noreferrer' }
  return null
}

export function OverviewPage() {
  useDocumentTitle()
  const { hero, work, process, services, stack, contact } = overview
  const promoOn = services.promo.remaining > 0

  return (
    <>
      {/* Hero (Figma 14:3 / 15:194) */}
      <Section id="hero" labelledBy="hero-title" spacing="none" className={styles.hero}>
        <div className={styles.heroRow}>
          <div className={styles.heroText}>
            <Tag variant="accent" className={styles.heroTag}>
              {hero.tag}
            </Tag>
            <h1 id="hero-title" className="t-display-hero">
              {hero.headlineLines.map((line) => (
                <span key={line} className={styles.line}>
                  {line}{' '}
                </span>
              ))}
            </h1>
            <p className={cx('t-body-16-strong', 'c-accent')}>{hero.audience}</p>
            <p className={cx('t-body-lead', 'c-muted')}>{hero.intro}</p>
            <div className={styles.heroCtas}>
              {hero.ctas.map((cta) => (
                <Button key={cta.label} {...targetProps(cta.target)} variant={cta.variant} arrow={cta.arrow} fullWidth="mobile">
                  {cta.label}
                </Button>
              ))}
            </div>
            {promoOn && (
              <Link to={targetProps({ type: 'section', id: 'services' }).to ?? '/#services'} className={styles.heroPromo}>
                <span className={styles.heroPromoDot} aria-hidden="true" />
                <span>
                  오픈 특가 진행 중 <span className={styles.heroPromoSep}>|</span> 남은 자리 <strong>{services.promo.remaining}건</strong>
                </span>
                <span className={styles.heroPromoMore}>
                  가격 보기 <span aria-hidden="true">→</span>
                </span>
              </Link>
            )}
          </div>
          <BrowserFrame
            className={styles.heroBrowser}
            url={hero.visual.desktop.url}
            src={hero.visual.desktop.image.src}
            alt={hero.visual.desktop.image.alt}
            width={hero.visual.desktop.image.width}
            height={hero.visual.desktop.image.height}
            sizes={HIDDEN_ON_MOBILE + ', (max-width: 1023px) 100vw, 600px'}
            priority
          />
          <div className={styles.heroPhone}>
            <MobileFrame
              src={hero.visual.mobile.image.src}
              alt={hero.visual.mobile.image.alt}
              width={hero.visual.mobile.image.width}
              height={hero.visual.mobile.image.height}
              displayWidth={240}
              priority
            />
          </div>
        </div>
        <ul className={styles.metrics}>
          {hero.metrics.map((m) => (
            <MetricItem key={m.label} metric={m} className={styles.metric} />
          ))}
        </ul>
      </Section>

      {/* Work (14:214 / 15:237) */}
      <Section id="work">
        <SectionHeading titleId="work-title" {...work.header} />
        <ul className={styles.bento}>
          {work.cards.map((card) => (
            <li
              key={card.slug}
              className={cx(styles.bentoItem, BENTO_AREA[card.desktopOrder])}
              style={{ '--m-order': card.mobileOrder } as CSSProperties}
            >
              <BentoCard
                to={casePath(card.slug)}
                image={card.image}
                category={card.category}
                title={card.title}
                description={card.description}
                metaLeft={card.metaLeft}
                metaRight={card.metaRight}
                size={card.size}
                mobileSize="S"
                fillImage={card.size === 'M' && card.desktopOrder <= 4}
                sizes={
                  card.size === 'L'
                    ? '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 720px'
                    : '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 600px'
                }
                className={styles.bentoCard}
              />
            </li>
          ))}
        </ul>
        <CtaBar
          className={styles.workCta}
          text={work.cta.text}
          cta={{ label: work.cta.button.label, to: targetProps(work.cta.button.target).to ?? '/#contact' }}
        />
      </Section>

      {/* Process (14:499 / 16:293) */}
      <Section id="process">
        <SectionHeading titleId="process-title" {...process.header} />
        <ol className={cx(styles.body, styles.process)}>
          {process.steps.map((s) => (
            <ProcessStep key={s.number} {...s} />
          ))}
        </ol>
      </Section>

      {/* Services (14:540 / 16:334) */}
      <Section id="services">
        <div className={styles.servicesHead}>
          <SectionHeading titleId="services-title" {...services.header} />
          <div className={styles.priceInfo}>
            {promoOn && (
              <Tag variant="accent" as="p" className={styles.promo}>
                오픈 특가 | 선착순 {services.promo.total}건 한정, 남은 자리 {services.promo.remaining}건
              </Tag>
            )}
            {promoOn && <p className={cx('t-caption-13', 'c-muted')}>{services.promoNote}</p>}
          </div>
        </div>
        <ul className={cx(styles.body, styles.services)}>
          {services.items.map((s) => (
            <ServiceCard
              key={s.number}
              number={s.number}
              title={s.title}
              description={s.description}
              regularPrice={s.regularPrice}
              salePrice={promoOn ? s.salePrice : undefined}
              duration={s.duration}
              related={s.related}
            />
          ))}
        </ul>
        <div className={styles.designNotice}>
          <span className={styles.designIcon} aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </span>
          <div className={styles.designText}>
            <h3 className="t-heading-20">{services.design.title}</h3>
            <p className={cx('t-body-16', styles.designBody)}>{services.design.body}</p>
          </div>
        </div>
        <p className={cx('t-caption-13', 'c-muted', styles.serviceNote)}>{services.note}</p>
      </Section>

      {/* Stack (14:778 / 16:376) */}
      <Section id="stack">
        <SectionHeading titleId="stack-title" {...stack.header} />
        <ul className={cx(styles.body, styles.three)}>
          {stack.groups.map((g) => (
            <StackCard key={g.name} title={g.name} subtitle={g.nameKo} items={g.items} />
          ))}
        </ul>
      </Section>


      {/* Contact (14:883 / 16:480) */}
      <Section id="contact" labelledBy="contact-title">
        <div className={styles.contact} data-cta-zone>
          <div className={styles.contactText}>
            <p className={cx('t-label-12', styles.contactEyebrow)}>{contact.eyebrow}</p>
            <h2 id="contact-title" className="t-display-section">
              {contact.titleLines.map((line) => (
                <span key={line} className={styles.line}>
                  {line}{' '}
                </span>
              ))}
            </h2>
            <p className={cx('t-body-lead', styles.contactBody)}>{contact.body}</p>
          </div>
          <dl className={styles.contactRows}>
            {contact.rows
              .filter((row) => row.value)
              .map((row) => {
                const attrs = row.target ? linkAttrs(row.target) : null
                return (
                  <div key={row.label} className={styles.contactRow}>
                    <dt className={cx('t-caption-13', styles.contactLabel)}>{row.label}</dt>
                    <dd className={cx('t-body-16-strong', row.muted ? styles.contactMuted : styles.contactValue)}>
                      {attrs ? (
                        <a {...attrs} className={styles.contactLink}>
                          {row.value}
                        </a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                )
              })}
          </dl>
          <div className={styles.contactCta}>
            <Button {...targetProps(contact.button.target)} variant={contact.button.variant} arrow={contact.button.arrow} fullWidth="mobile">
              {contact.button.label}
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}

