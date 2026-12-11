/**
 * Content types for the EUN STUDIO portfolio site.
 *
 * Rules (see docs/design-spec.md and the site brief):
 * - All visible strings are verbatim from Figma (02 Overview, 03 Case Studies).
 * - Unknown values are `null` with a `// TODO:` comment. The UI must hide null items.
 * - Links are router-agnostic (`Target`). Components turn them into hrefs, so the
 *   choice of hash or browser routing stays in one place.
 * - Image `src` is a file name inside `public/assets/`. Build the URL with
 *   `import.meta.env.BASE_URL + 'assets/' + src`.
 */

/** Overview section anchors (spec 1, "권장 앵커 id"). */
export type SectionId = 'work' | 'process' | 'services' | 'stack' | 'contact';

export type CaseSlug =
  | 'bfk-homepage-cms'
  | 'company-homepage-recruit'
  | 'coffee-farm-erp'
  | 'kodex-online-expo'
  | 'care-admin-console'
  | 'team-balancer';

/** Where a link goes. Components map this to an href. */
export type Target =
  /** Overview page, scrolled to a section. On a case page this means "go to home, then the anchor". */
  | { type: 'section'; id: SectionId }
  /** Overview page top. */
  | { type: 'home' }
  /** A case detail page. */
  | { type: 'case'; slug: CaseSlug }
  /** Another site. Open in a new tab with rel="noopener noreferrer". */
  | { type: 'external'; url: string }
  /** Email. Build with `mailtoHref()` from site.ts. */
  | { type: 'mailto'; email: string; subject?: string };

export interface ImageAsset {
  /** File name in public/assets, e.g. "case01-key-main.jpg". */
  src: string;
  alt: string;
  /** Intrinsic pixel size of the file (for width/height attributes, no layout shift). */
  width: number;
  height: number;
}

export interface CtaButton {
  label: string;
  target: Target;
  variant: 'primary' | 'secondary';
  /** Figma `Show arrow`: render " →" after the label as a text glyph. */
  arrow: boolean;
}

export interface SectionHeaderContent {
  eyebrow: string;
  title: string;
  /** Omitted when Figma hides the description (case Tech points). */
  description?: string;
}

/* ------------------------------------------------------------------ */
/* Site                                                                */
/* ------------------------------------------------------------------ */

export interface NavItem {
  label: string;
  target: Target;
}

export interface ContactLink {
  label: string;
  /** Text shown on screen. */
  display: string;
  /** null = hide the whole row. */
  target: Target | null;
}

export interface SeoMeta {
  title: string;
  description: string;
  /** Absolute canonical URL. */
  canonical: string;
}

export interface SiteContent {
  brand: {
    /** Header logo text (replaces Figma "장은희"). */
    name: string;
    /** Small text next to the brand (Figma "Web Developer"). */
    tagline: string;
  };
  person: {
    name: string;
    nameEn: string;
    role: string;
  };
  contact: {
    email: string;
    /** Prefilled mail subject used by every mailto link. */
    mailSubject: string;
    githubUrl: string;
    githubDisplay: string;
    /** null until the Kmong service URL is decided. Hide when null. */
    kmongUrl: string | null;
  };
  nav: {
    /** Desktop anchors (mobile Figma has none). */
    items: NavItem[];
    /** Right-side button. Desktop and mobile labels differ in Figma. */
    cta: { label: string; mobileLabel: string; target: Target; variant: 'primary'; arrow: false };
  };
  footer: {
    copyright: string;
  };
  seo: SeoMeta & {
    siteName: string;
    locale: string;
    lang: string;
    themeColor: string;
    /** Absolute URL of the 1200x630 OG image. */
    ogImage: string;
    ogImageAlt: string;
    ogImageWidth: number;
    ogImageHeight: number;
  };
}

/* ------------------------------------------------------------------ */
/* Overview                                                            */
/* ------------------------------------------------------------------ */

export interface MetricNumber {
  kind: 'number';
  /** Inter Bold 48. */
  value: string;
  /** Noto Sans KR Bold 24 after the number. */
  unit: string;
  label: string;
  note: string;
  /** Optional link on the note (spec suggestion). */
  noteTarget?: Target;
}

export interface MetricText {
  kind: 'text';
  /** Noto Sans KR Bold 44 text value. */
  value: string;
  label: string;
  note: string;
  noteTarget?: Target;
}

export type Metric = MetricNumber | MetricText;

export interface HeroContent {
  tag: string;
  /** Desktop keeps these 4 forced line breaks. */
  headlineLines: string[];
  audience: string;
  intro: string;
  ctas: CtaButton[];
  visual: {
    /** BrowserFrame (desktop). */
    desktop: { image: ImageAsset; url: string };
    /** MobileFrame image (mobile hero only). Already includes the bezel. */
    mobile: { image: ImageAsset };
  };
  metrics: Metric[];
}

export interface WorkCard {
  slug: CaseSlug;
  category: string;
  title: string;
  description: string;
  /** Meta is rendered as `metaLeft` + " | " + `metaRight` (three pieces in Figma). */
  metaLeft: string;
  metaRight: string;
  image: ImageAsset;
  /** Desktop bento size. L = 720 wide, M = 464 (rows 1-2) or 592 (row 3). */
  size: 'L' | 'M';
  /** 1-based positions. */
  desktopOrder: number;
  mobileOrder: number;
}

export interface OtherExperienceItem {
  /** Small tag, e.g. 회사, 비공개. */
  label: string;
  title: string;
  body: string;
}

export interface WorkContent {
  header: SectionHeaderContent;
  cards: WorkCard[];
  /** Compact list under the bento: other career work and private projects (replaces the Trust section, 2026-12-11). */
  otherExperience: { title: string; items: OtherExperienceItem[] };
  cta: { text: string; button: CtaButton };
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ProcessContent {
  header: SectionHeaderContent;
  deliverableLabel: string;
  steps: ProcessStep[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  /** Struck-through regular price. */
  regularPrice: string;
  /** Open-sale price (accent). */
  salePrice: string;
  /** Includes the leading "| " exactly as Figma shows. */
  duration: string;
  related: string;
  /**
   * Hidden Figma variant for after the open sale ends ("Price / 정상가").
   * Stored only. Do not render.
   */
  regularPriceText: string;
}

export interface ServicesContent {
  header: SectionHeaderContent;
  /**
   * Open sale, first come first served. While `remaining > 0` the cards show the
   * struck-through regular price and the sale price; at 0 they show the regular price only
   * and the promo tag and hero link disappear.
   */
  promo: { total: number; remaining: number };
  /** Shown next to the prices. */
  vatNote: string;
  items: ServiceItem[];
  /** Design scope notice under the service cards (user request 2026-12-11, not in Figma). */
  design: { title: string; body: string };
  note: string;
}

export interface StackGroup {
  name: string;
  nameKo: string;
  items: string[];
}

export interface StackContent {
  header: SectionHeaderContent;
  groups: StackGroup[];
}

export interface ContactRow {
  label: string;
  value: string;
  target: Target | null;
  /** Figma paints the 응답 시간 value muted (#71717A). */
  muted?: boolean;
}

export interface ContactContent {
  eyebrow: string;
  /** Desktop shows two lines; join with a space for mobile. */
  titleLines: string[];
  body: string;
  button: CtaButton;
  rows: ContactRow[];
}

export interface OverviewContent {
  hero: HeroContent;
  work: WorkContent;
  process: ProcessContent;
  services: ServicesContent;
  stack: StackContent;
  contact: ContactContent;
}

/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* ------------------------------------------------------------------ */

export type OverviewRow =
  /** Plain text. Several lines are stacked with gap 10. */
  | { kind: 'text'; label: string; lines: string[] }
  /** Bullet list, optionally split into bold sub-groups. */
  | { kind: 'list'; label: string; lead?: string; groups: { heading?: string; items: string[] }[] }
  /** Tag Default chips. */
  | { kind: 'tags'; label: string; tags: string[] }
  /** Live link row. Items with a target render as accent links, others as text. */
  | {
      kind: 'links';
      label: string;
      items: { text: string; target: Target | null; tone: 'accent' | 'text' }[];
    };

export interface PsrCard {
  /** One entry per Figma line (two-line titles in Case 04 RESULT, Case 06 SOLUTION). */
  titleLines: string[];
  body: string;
}

export type KeyScreen =
  | { kind: 'browser'; url: string; image: ImageAsset; caption: string }
  /** Pre-rendered image shown as-is (Case 04 mobile pair block). */
  | { kind: 'image'; image: ImageAsset; caption: string }
  /** HTML text card in place of a screenshot (Case 05 Storybook). */
  | { kind: 'text-card'; eyebrow: string; title: string; body: string; tags: string[]; caption: string };

export interface CaseStudy {
  slug: CaseSlug;
  /** "01" to "06". */
  number: string;
  /** Short name used in nav, footers, alt text ("기업 홈페이지 + 채용 + 관리자"). */
  shortName: string;
  eyebrow: string;
  title: string;
  summary: string;
  /** Figma max width of the summary (860 default, 880 for cases 04 to 06). */
  summaryMaxWidth: number;
  /** First tag is Accent, the rest Default. */
  tags: string[];
  cover: {
    desktop: { image: ImageAsset; url: string; /** BrowserFrame width in the 1200 cover area. */ frameWidth: number };
    /** Absent for cases 03 and 05 (BrowserFrame only). */
    mobile?: { image: ImageAsset };
  };
  overview: OverviewRow[];
  problem: PsrCard;
  solution: PsrCard;
  result: PsrCard;
  keyScreens: {
    header: SectionHeaderContent;
    main: KeyScreen;
    /** 2 columns, one or two rows. */
    grid: KeyScreen[];
  };
  techPoints: {
    header: SectionHeaderContent;
    items: { number: string; title: string; body: string }[];
  };
  cta: {
    title: string;
    subtitle: string;
    button: CtaButton;
  };
  footnote: string;
  seo: { title: string; description: string };
}
