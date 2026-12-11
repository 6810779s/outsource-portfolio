# 컴포넌트 API (Engineer A)

Content(`src/content/*.ts`)와 Engineer B가 맞춰 쓰는 공용 컴포넌트 목록입니다. 소스의 JSDoc이 기준이고, 여기에는 요약만 적었습니다.
- 이미지 `src`는 `public/assets/` 안의 **파일 이름**만 넘깁니다(`case01-key-main.jpg`). URL은 컴포넌트가 `BASE_URL`로 만듭니다.
- 리스트 안에 들어가는 카드(`ProcessStep`, `ServiceCard`, `MetricTile`, `StackCard`, `InfoCard`, `PsrCard`, `TechPoint`)는 기본값이 `<li>`입니다. 부모를 `<ul>`/`<ol>`로 감싸고 그리드는 부모에서 잡으세요. `as="div"`로 바꿀 수 있습니다.
- 카드 제목은 `h3`입니다(섹션 제목이 `h2`).

## 헬퍼 (`src/lib/`)
| 이름 | 설명 |
|---|---|
| `asset(file)` | `'/outsource-portfolio/assets/' + file` |
| `cx(...classes)` | 클래스 이름 합치기 |
| `useDocumentTitle(title?)` | `"{title} \| EUN STUDIO"`. 인자 없으면 기본 사이트 제목 |
| `targetProps(target)` | content의 `Target`을 `Button` props로: section `/#id`, home `/`, case `/work/{slug}/`, external 새 탭, mailto(제목 인코딩) |
| `casePath(slug)`, `sectionPath(id)` | `/work/{slug}/`, `/#{id}` |

예: `<Button {...targetProps(cta.target)} variant={cta.variant} arrow={cta.arrow}>{cta.label}</Button>`

## 레이아웃 (`src/components/layout/`)
| 컴포넌트 | Props | 비고 |
|---|---|---|
| `Layout` | - | ScrollToTop, SkipLink, Header, `<main id="main">`, Footer. App에서 라우트 element로 사용 |
| `Header` | `brand?='EUN STUDIO'`, `brandSub?='Web Developer'`, `nav?: {label, to}[]`, `ctaTo?='/#contact'`, `ctaLabel?='상담 요청하기'`, `ctaLabelMobile?='문의'` | site.ts 값을 넘겨도 되고 기본값도 같음. 앵커는 900px 이상에서만 표시 |
| `Footer` | `text?='© 2026 EUN STUDIO \| 프론트엔드 중심 풀스택 개발자'` | site.ts `footer.copyright`를 넘기면 됨. 위 여백 48 |
| `Container` | `as?`, `className?` | 최대 1200 + 좌우 여백(120 → 유동 → 모바일 20) |
| `Section` | `id?`, `labelledBy?` (기본 `${id}-title`, `null`이면 생략), `spacing?: 'default' \| 'none'`, `contained?=true`, `className?` | 위 여백 = 섹션 간격(120/96/72). 첫 블록(Hero, 케이스 Cover)은 `spacing="none"` |
| `SkipLink` | - | `본문으로 건너뛰기` |
| `ScrollToTop` | - | 해시 있으면 그 요소로, 없으면 맨 위로 |

Header 아래 Hero 간격은 페이지가 잡습니다(데스크톱 80, 모바일 Figma 기준 약 24).

## UI (`src/components/ui/`)
| 컴포넌트 | Props | Figma |
|---|---|---|
| `Button` | `children`, `variant?: 'primary' \| 'secondary'`, `arrow?`, `fullWidth?: boolean \| 'mobile'`, 그리고 `to`(라우터 경로) **또는** `href`(+`external?`) | CTAButton 9:16. 항상 `<a>`. 높이 48 |
| `Tag` | `children`, `variant?: 'default' \| 'accent'`, `as?: 'span' \| 'li' \| 'p'` | Tag 9:9. 점선 [확인 필요] 변형 없음 |
| `TagList` | `items: string[]`, `firstAccent?`, `label?` (aria-label) | `<ul>` gap 8. 케이스 커버 태그는 `firstAccent` |
| `Img` | `src`, `alt`, `width`, `height`, `priority?`, `className?`, `style?`, `sizes?` | lazy + async 기본. `priority`면 eager + fetchpriority high. JPG/PNG는 `<picture>`로 WebP(원본, 800w, 1600w) srcset을 내고 원본은 fallback. 이미지를 바꾸면 `npm run images` |
| `BrowserFrame` | `url`, `src`, `alt`, `width`, `height`, `priority?`, `flat?`, `sizes?`, `className?`, `style?` | 9:17. 폭은 부모 100%. 스크린 16:10, cover/top |
| `MobileFrame` | `src`, `alt`, `width?=559`, `height?=1173`, `displayWidth?` (기본 280), `priority?` | 9:27. PNG에 베젤 포함, CSS는 drop-shadow만. Hero 모바일 257 |
| `Card` | `tone?: 'surface' \| 'soft'`, `shadow?`, `padding?: 0\|24\|28\|32\|40`, `gap?: 8\|12\|16\|20`, `radius?: 12\|16`, `as?` | 범용 카드 셸(Contact 같은 특수 블록 제외) |
| `SectionHeading` | `eyebrow`, `title`, `description?`, `titleId?`, `level?='h2'`, `width?: 'full' \| 'narrow'(720)` | SectionHeader 9:70. `titleId`는 `Section`의 `${id}-title`과 맞추기 |
| `BentoCard` | `to`, `image: ImageAsset`, `category`, `title`, `description`, `metaLeft`, `metaRight`, `size?: 'L' \| 'M' \| 'S'`, `mobileSize?: 'M' \| 'S'`, `fillImage?`, `level?`, `sizes?` | ProjectCard 9:63. 카드 전체가 링크. L → 모바일 M, M → 모바일 S가 기본. 모바일 첫 두 카드(비영리, 기업)는 Figma가 M이므로 `mobileSize="M"`. 데스크톱 1, 2행의 M 카드는 `fillImage`(행 높이 671 채움) |
| `ProcessStep` | `number`, `title`, `description`, `deliverable` | 9:74. 라벨 `산출물` 고정 |
| `ServiceCard` | `number`, `title`, `description`, `regularPrice`, `salePrice`, `duration`, `related` | content `ServiceItem`과 이름 동일(`regularPriceText`는 넘기지 않음) |
| `MetricTile` | 숫자형: `value`, `unit` / 텍스트형: `textValue` / 공통: `label`, `note?`, `noteHref?`(새 탭), `noteTo?`(앱 안 링크) | 9:64. content `Metric`: `kind==='text'`면 `textValue={m.value}`. `noteTarget`이 external이면 `noteHref={url}` |
| `StackCard` | `title`, `subtitle`, `items` | content `StackGroup`: `title=name`, `subtitle=nameKo` |
| `InfoCard` | `title`, `body` | Trust List 카드 |
| `CtaBar` | `text`, `cta: {label, to}` | Bento CTA. 모바일 세로 + 버튼 100% |

## 케이스 (`src/components/case/`)
| 컴포넌트 | Props | 비고 |
|---|---|---|
| `CoverVisual` | `browser: {url, src, alt, width, height}`, `mobile?: {src, alt, width, height}`, `browserWidth?` (1200 캔버스 기준: 1080/1000/1200) | 데스크톱은 겹침(폰 left 920, top 218, 폭 280을 비율로). 모바일은 폰이 있으면 폰만, 없으면 브라우저만. 브라우저 이미지는 priority |
| `OverviewTable` | `rows: {label, content: ReactNode}[]`, `label?` | `<dl>`. 라벨 200(태블릿 160), 모바일은 위아래. 값 안의 `<a>`는 accent |
| `BulletList` | `items: ReactNode[]` | `•` 불릿. content `kind:'list'`의 `groups`는 그룹마다 `heading`(굵게) + BulletList |
| `PsrCard` | `kind: 'problem' \| 'solution' \| 'result'`, `title: ReactNode`, `body` | 2줄 제목은 `titleLines`를 `<br />`로 이어서 |
| `TechPoint` | `number`, `title`, `body` | 위 2px 선 |
| `KeyScreen` | `caption`, `browser?: {url, src, alt, width, height}`, `sizes?`, `children?` | `<figure>`. content `kind:'image'`는 `children`에 `<Img>`, `kind:'text-card'`는 `children`에 `<TextCard>` |
| `TextCard` | `eyebrow`, `title`, `body`, `tags?` | Case 05 Storybook 카드. KeyScreen 슬롯 높이를 채움 |
| `CtaBlock` | `title`, `subtitle`, `ctaLabel?='비슷한 프로젝트 상담하기'`, `ctaTo?='/#contact'`, `titleId?` | 다크 블록. Footnote는 `<p className="t-caption-12 c-muted">` |

## 페이지 (Engineer B)
- `src/pages/OverviewPage.tsx`: Hero, Bento 그리드, Contact 카드 같은 섹션 전용 배치는 페이지 CSS(`OverviewPage.module.css`)에 있습니다.
- `src/pages/CasePage.tsx`: 케이스 6개 공용 템플릿. 없는 slug는 NotFoundPage. `useDocumentTitle(title, description)`으로 제목과 설명을 바꿉니다.
- `src/entry-server.tsx`: 빌드 때만 쓰는 정적 렌더 진입점(`scripts/prerender-meta.mjs`).

## 텍스트 유틸 클래스 (`src/styles/typography.css`)
`t-display-56`, `t-display-hero`, `t-display-44`, `t-display-section`, `t-display-32`, `t-heading-24`, `t-heading-20`, `t-body-18`, `t-body-lead`, `t-body-16`, `t-body-16-strong`, `t-body-14`, `t-caption-13`, `t-caption-12`, `t-label-12`(대문자), `t-metric-48`(Inter), `t-number-28`(Inter), 색 `c-muted`, `c-accent`, 그리고 `sr-only`.
