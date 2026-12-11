# EUN STUDIO 포트폴리오 사이트 디자인 스펙

Figma fileKey `9WDE83MyIa3cbYANq8FzrM`에서 읽어 정리한 구현 스펙입니다. 이 문서와 `docs/tokens.css`, `docs/figma-shots/*.png`만 보고 만들 수 있게 썼습니다.

- 구현 대상: `02 Overview` 데스크톱 1440(14:2), 모바일 390(15:193) / `03 Case Studies` 케이스 6개(데스크톱 1440만 존재)
- 구현하지 않음: 숨김 레이어(아래 "숨김 요소와 표시 금지 목록"), `_archive`, 04/05/06 페이지
- 표기: `W x H`는 px, 색은 `tokens.css` 변수명. "verbatim"은 Figma 문구 그대로라는 뜻입니다. 줄바꿈 표시(`/`)가 없으면 자연 줄바꿈으로 둡니다. Figma 텍스트 상자가 1440 폭에서 줄을 나눈 위치는 구현에서 따라 할 필요 없습니다(헤드라인 4줄만 예외, 아래 명시).

---

## 0. 전역 규칙

### 0.1 브랜드 치환 (브리프 지정)
- Figma 헤더 로고는 텍스트 `장은희` + `Web Developer`입니다. 브리프에 따라 헤더 로고 텍스트는 **EUN STUDIO**로 바꿉니다. 차이점으로 기록합니다.
  - 제안: 데스크톱은 `EUN STUDIO`(Heading/20 Bold, --color-text) + 옆에 `Web Developer`(Body/16, --color-text-muted, gap 8). 모바일은 두 줄(`EUN STUDIO` 20 Bold / `Web Developer` Caption/12). 기존 Figma 레이아웃 그대로 문자열만 교체.
  - 본문 속 `장은희`(히어로 소개 문장, 푸터 저작권)는 개발자 실명이므로 그대로 둡니다.
- `<title>`, OG site_name, favicon 글자도 EUN STUDIO.

### 0.2 연락처 (브리프 우선)
- Figma Contact 이메일 값은 다른 주소(gmail 계정, 공개 금지)이지만, 브리프 규칙 5가 `6810779s@naver.com`으로 정했습니다. **사이트에는 `6810779s@naver.com`** 을 씁니다(차이점, 리드 확인 대상).
- GitHub: 표시 `github.com/6810779s`, 링크 `https://github.com/6810779s`.
- 크몽 행은 Figma에서 숨김 + URL 미정 → 화면에서 숨기고 콘텐츠 파일에 `TODO:`.

### 0.3 공개 규칙 요약
- 금지 단어는 레이어 이름에 일부 있습니다(Case 02 프레임 이름 등). 코드, 파일명, alt에 옮기지 마세요. 케이스 02는 "기업 홈페이지 + 채용 + 관리자", 케이스 05는 "돌봄 기관 관리자 콘솔 + AI 리포트"로 부릅니다.
- 점선 테두리 pill(`Need Check`, `Tag/[확인 필요]`)은 어떤 형태로든 화면에 내보내지 않습니다. 6절 목록 참고.

### 0.4 폰트
- Figma 사용 폰트: **Noto Sans KR** (Regular 400, Medium 500, Bold 700), **Inter** Bold 700(숫자 전용: MetricTile 값, Tech points 번호 01/02/03).
- 둘 다 웹 로딩 가능(Google Fonts, 또는 `@fontsource/noto-sans-kr`, `@fontsource/inter` 셀프 호스팅).
- 권장: GitHub Pages 정적 배포이므로 **셀프 호스팅(@fontsource) + `font-display: swap`**. Noto Sans KR은 용량이 크므로 fontsource의 unicode-range 분할 파일(korean subset) 그대로 사용, weight 400/500/700만 import. Inter는 700 하나, latin subset만.
  - Google Fonts를 쓸 경우: `https://fonts.googleapis.com/css2?family=Inter:wght@700&family=Noto+Sans+KR:wght@400;500;700&display=swap` + `preconnect` 두 줄.
- fallback 스택은 tokens.css `--font-sans` 참고.
- Inter 숫자 뒤의 한글 단위(`년+`, `건`, `인 전담`)는 Noto Sans KR Bold 24.

### 0.5 페이지 공통 레이아웃
- 배경 `--color-bg` (#FAFAF9). 
- 데스크톱: 콘텐츠 폭 1200, 좌우 120 여백(1440 기준). 1440보다 넓으면 1200 고정 가운데 정렬, 좁으면 좌우 여백을 줄여 유동.
- 섹션 간격: 데스크톱 120 / 모바일 72. 모바일 좌우 여백 20(콘텐츠 350).
- 섹션 내부 "헤더 → 본문" 간격: 데스크톱 48, 모바일 32.

---

## 1. Overview 페이지 (데스크톱 14:2, 모바일 15:193)

섹션 순서: **Hero → Work → Process → Services → Stack → Trust → Contact(+Footer)**. Testimonials(74:428 / 75:421)는 숨김이라 만들지 않습니다.

권장 앵커 id: `#work`, `#process`, `#services`, `#stack`, `#trust`, `#contact`.

### 1.1 Hero (데스크톱 14:3, 1200 x 958 / 모바일 15:194, 350 x 1797)
레퍼런스: `figma-shots/overview-desktop-hero.png`, `overview-mobile-hero.png`

**Nav** (데스크톱 높이 48, 상단 padding 32 / 모바일 상단 16)
- 좌: 브랜드(0.1 참고). Figma 원문 `장은희` + `Web Developer`.
- 가운데(데스크톱만): 앵커 4개, Body/16 Regular, --color-text, gap 40: `작업 사례`, `진행 과정`, `서비스`, `문의`
  - 링크 대상(Figma 미정의, 제안): 작업 사례 → `#work`, 진행 과정 → `#process`, 서비스 → `#services`, 문의 → `#contact`
- 우: CTAButton Primary, 화살표 없음. 데스크톱 라벨 `상담 요청하기`(140 x 48), 모바일 라벨 `문의`(78 x 48). → `#contact`
- 모바일은 앵커 메뉴 없음(햄버거도 Figma에 없음). 브랜드 2줄 세로 배치: 20 Bold / Caption/12 muted.

**Hero Row** (데스크톱: nav 아래 80, 가로 flex gap 56, 세로 가운데 정렬)
- 왼쪽 Hero Text (폭 544, 세로 gap 28 / 모바일 gap 20, 폭 100%)
  1. Tag Accent: `프론트엔드 중심 풀스택 개발자`
  2. Headline, Display/56 Bold, --color-text (모바일 34px / lh 1.25 / -1.5%). **4줄 고정 줄바꿈**:
     `홈페이지부터` / `관리자 페이지까지,` / `한 사람이 끝까지` / `만듭니다`
  3. Target Audience, Body/16-Strong, --color-accent: `소상공인, 단체, 스타트업을 위한 홈페이지와 관리자 페이지`
  4. 소개, Body/18 muted (모바일 Body/16): `화면과 서버를 함께 다루는 개발자 장은희입니다. 무엇을 만들지 같이 정리하고, PC, 모바일 화면과 직접 글, 사진을 바꿀 수 있는 관리자 페이지까지 만든 뒤, 오픈 후 수정도 맡습니다.`
  5. CTAs (데스크톱 가로 gap 12 / 모바일 세로 gap 10, 각 버튼 폭 100%)
     - Primary + 화살표: `프로젝트 상담하기 →` → `#contact`
     - Secondary: `작업 사례 보기` → `#work`
- 오른쪽(데스크톱): BrowserFrame 폭 600, URL `biblesforkorea.org`, 스크린 16:10. 이미지 `case01-cover-desktop.jpg`
- 모바일: Hero Visual 블록(폭 100%, bg --color-accent-soft, radius 20, padding 24 0, 가운데 정렬) 안에 MobileFrame(약 257 x 538). 이미지 `case01-cover-mobile.png`. 데스크톱의 브라우저 프레임 대신 이것만 보입니다.

**Hero Metrics** (데스크톱: Hero Row 아래 80, 3열 gap 16 / 모바일: 세로 gap 12)
MetricTile 3개 (값 Inter Bold 48 accent + 단위 Noto Bold 24 accent, 라벨 Body/16-Strong, 근거 Caption/12 muted):
| 값 | 단위 | 라벨 | 근거 |
|---|---|---|---|
| `3` | `년+` | `실무 개발 경력` | `IT 기업 2곳, 심리연구 기업 1곳, 프리랜서` |
| `2` | `년+` | `오픈 후 직접 개선` | `Bibles for Korea, 2022.10~2025.01` |
| `4` | `건` | `외주 프로젝트` | `홈페이지, ERP, 전시 사이트, 팀 배정 서비스` |

각 타일 위의 `[확인 필요]` pill(74:359/361/363, 75:372/374/376)은 숨김 → 표시 금지.

### 1.2 Work (데스크톱 14:214 / 모바일 15:237)
레퍼런스: `overview-desktop-work.png`, `overview-mobile-work.png`

SectionHeader: eyebrow `Selected Work` / 제목 `대표 작업` / 설명 `혼자 끝까지 만든 사이트부터 팀에서 맡은 업무용 화면까지, 실제 결과물 화면입니다.`

**Bento Grid (데스크톱, gap 16)**
- Row 1: [L 720] 비영리 단체 | [M 464, 높이 stretch] 국방 전시
- Row 2: [M 464, stretch] 커피 ERP | [L 720] 기업 홈페이지
- Row 3: [592] 돌봄 콘솔 | [592] 모집 서비스 (각 flex 1)
- Row 높이: 1, 2행 671, 3행 약 590.

카드 공통(ProjectCard): bg surface, 1px border, radius 16, Shadow/Card, overflow hidden. 위 Screen 이미지(object-fit cover) + 아래 Body.
- L 카드: 이미지 16:10 (720 x 450), Body padding 32, gap 12, 제목 Display/32, 설명 Body/18.
- M/일반 카드: Body padding 24, gap 12, 제목 Heading/24, 설명 Body/16. M(464) 카드는 행 높이 671을 맞추기 위해 이미지가 남은 높이를 채움(object-fit cover, 가운데 기준 크롭).
- 3행 카드: 이미지 비율 588:368(약 16:10).
- Body 순서: 카테고리 Tag(Accent) → 제목 → 설명 → Meta(Caption/13 Medium muted, padding-top 8, gap 8, `기간` `|` `역할` 세 조각)
- 카드 전체를 해당 케이스 상세 페이지 링크로 제안(Figma 미정의).

| 순서(데스크톱) | 카테고리 | 제목 | 설명 | Meta 왼쪽 | Meta 오른쪽 | 이미지 | 링크 |
|---|---|---|---|---|---|---|---|
| R1 L | `홈페이지, CMS` | `비영리 단체 홈페이지, CMS` | `운영진이 직접 글을 올리는 홈페이지를 혼자 만들었습니다` | `2022.10–2025.01 \| 운영 중` | `외주 \| 프론트엔드 1인` | `case01-key-main.jpg` | case 01 |
| R1 M | `검색 사이트` | `온라인 국방 전시 사이트` | `약 4주 만에 검색, 상세, 한/영 전환, 반응형 완성` | `2024.12–2025.01` | `외주 \| 프론트 전담` | `case04-cover-desktop.jpg` | case 04 |
| R2 M | `업무용 웹앱` | `커피 농가 관리 ERP` | `농부, 면장, 나무 거래 등록 화면과 공통 입력 컴포넌트 담당` | `2025.03–07` | `외주 \| 프론트 2인 중 1명` | `case03-key-main.jpg` | case 03 |
| R2 L | `홈페이지, 채용 접수` | `기업 홈페이지, 채용 시스템` | `한/영 홈페이지, 채용 접수, 관리자를 혼자 구축하고 v2 개편까지 진행` | `2025.07–2026.04 \| 운영 중` | `회사 \| 1인 풀스택` | `case02-cover-desktop.jpg` | case 02 |
| R3 | `관리자, 대시보드` | `돌봄 기관 관리자 콘솔` | `기관 관리자 웹과 AI 돌봄 리포트 서버 작업` | `2025.09–12` | `회사 \| 웹 전담 + 서버 일부` | `case05-cover-desktop.jpg` | case 05 |
| R3 | `신청 접수` | `모집, 신청, 팀 배정 서비스` | `신청서 접수, 마감, 자동 팀 배정, 공지를 한 곳에서` | `2026.11 \| 배포 완료` | `외주 \| 1인 개발` | `case06-cover-desktop.jpg` | case 06 |

(표의 `\|`는 문자 `|` 입니다. Meta는 `왼쪽` + 구분자 `|` + `오른쪽` 세 텍스트.)

- 비공개 안내 Note (Caption/13 Medium muted, 그리드 맨 아래): `이 외에 고객사 요청으로 비공개인 프로젝트 2건이 있습니다 (거래소 웹, 대기업 관제 시스템)`
- **모바일 Bento List**: 1열 gap 16, 순서가 다릅니다: 비영리 단체 → 기업 홈페이지 → 커피 ERP → 국방 전시 → 돌봄 콘솔 → 모집 서비스. 앞 두 카드는 M 스타일(제목 Heading/24, 설명 Body/16, 이미지 16:10), 뒤 네 카드는 S 스타일(Body gap 8, 제목 Heading/20, 설명 Body/14, 이미지 16:10). 데이터는 위 표와 동일.
- 카드 위 dashed pill `Need Check / 공개 동의`(74:434, 74:436, 75:427, 75:429)는 내부 텍스트만 숨김이고 테두리 상자는 보입니다. **구현 금지.**

**Bento CTA** (그리드 아래 48): bg --color-accent-soft, radius 16, padding 28 32, 가로 flex gap 24 가운데 정렬.
- 문구 Body/18 --color-text: `비슷한 사이트가 필요하신가요? 사례를 보고 편하게 물어보세요`
- 버튼 Primary + 화살표 `프로젝트 상담하기 →` → `#contact`
- 모바일: 세로 배치, padding 24, 버튼 폭 100%, 문구와 버튼 사이 16.

### 1.3 Process (데스크톱 14:499 / 모바일 16:293)
레퍼런스: `overview-desktop-process.png`, `overview-mobile-process.png`

SectionHeader: `Process` / `진행 과정` / `상담부터 오픈 후 수정까지, 단계마다 직접 확인하실 수 있는 결과물을 드립니다.`

ProcessStep 5개: 데스크톱 5열 gap 16(각 약 227, 높이 stretch), 모바일 세로 gap 12.
카드: surface, 1px border, radius 16, padding 24, gap 12. 번호 Heading/20 accent, 제목 Heading/20 text, 설명 Body/14 muted, 하단 산출물 박스(bg --color-bg, radius 8, padding 8 12, gap 8): 라벨 `산출물`(Caption/12 muted, 고정) + 값(Caption/13 Medium text).

| 번호 | 제목 | 설명 | 산출물 |
|---|---|---|---|
| `01` | `상담` | `만들고 싶은 것, 예산, 오픈 날짜를 듣고 꼭 필요한 기능부터 범위를 정합니다.` | `범위 정리표, 견적서` |
| `02` | `기획` | `페이지 구성과 기능 목록, 화면 흐름을 문서로 정리해 함께 확인합니다. 개발 중 '이게 아니었는데'를 줄이는 단계입니다.` | `기능 목록 \| 화면 흐름도` |
| `03` | `개발` | `PC, 모바일 화면을 함께 만들고, 진행 중인 결과를 링크로 공유해 직접 눌러 보실 수 있게 합니다.` | `테스트 링크` |
| `04` | `검수` | `PC, 태블릿, 휴대폰에서 직접 확인하고, 요청하신 수정 사항을 목록으로 관리해 빠짐없이 반영합니다.` | `수정 반영 체크리스트` |
| `05` | `오픈, 유지보수` | `사이트를 공개하고, 관리자 페이지 사용법을 안내합니다. 오픈 후 생기는 오류와 변경 요청도 맡습니다.` | `사용 안내 \| 오픈 후 수정 지원 (무상 기간 1개월)` |

(Figma 텍스트에 1440 폭용 강제 줄바꿈이 들어 있어 위처럼 이어 붙였습니다.)

### 1.4 Services (데스크톱 14:540 / 모바일 16:334)
레퍼런스: `overview-desktop-services.png`, `overview-mobile-services.png`

Header Group(gap 20): SectionHeader `Services` / `이런 작업을 맡습니다` / `작은 랜딩 페이지부터 직원이 매일 쓰는 업무 화면까지 만듭니다.` + 아래 Promo Badge(Tag Accent): `오픈 특가 | 선착순 5건까지 정상가에서 할인`

Service Grid: 데스크톱 3열 x 2행 gap 16(1행 카드 높이 264, 2행 283; 같은 행은 같은 높이), 모바일 1열 gap 12.
카드: surface, 1px border, radius 16, padding 32(모바일 24), 세로 gap 12, 그림자 없음.
- 번호 Label/12 accent(대문자 스타일) → 제목 Heading/20 → 설명 Body/16 muted → 가격줄 → Related(위 1px border-top, padding-top 12, Caption/13 Medium muted)
- 가격줄(flex wrap, gap 4 8, 세로 가운데): 정상가 취소선(Caption/13 Medium muted, `text-decoration: line-through`) + 특가(Body/16-Strong accent) + 기간(Caption/13 Medium muted)

| 번호 | 제목 | 설명 | 정상가(취소선) | 특가 | 기간 | 관련 사례 |
|---|---|---|---|---|---|---|
| `01` | `랜딩 페이지` | `서비스나 이벤트를 소개하는 한 페이지, PC와 모바일 대응` | `30만 원` | `20만 원부터` | `\| 약 3일` | `관련 사례: 비영리 단체` |
| `02` | `반응형 홈페이지` | `5페이지 내외의 회사, 단체 홈페이지와 검색 노출 기본 설정` | `80만 원` | `50만 원부터` | `\| 약 1주` | `관련 사례: 비영리 단체, 기업 홈페이지` |
| `03` | `관리자 페이지` | `글, 사진, 공지를 개발자 없이 직접 올리고 고치는 화면` | `100만 원` | `70만 원부터` | `\| 약 1주` | `관련 사례: 비영리 단체, 기업 홈페이지, 돌봄 콘솔` |
| `04` | `다국어 작업` | `언어 1개 추가, 언어 전환 버튼과 번역 문구 관리` | `30만 원` | `20만 원부터` | `\| 약 3일` | `관련 사례: 기업 홈페이지(한/영), 국방 전시(한/영), 커피 ERP(한/라오스어, 팀 작업)` |
| `05` | `반응형 전환, 사이트 개선` | `모바일에서 깨지는 화면 수정, 느린 화면 개선` | `20만 원` | `10만 원부터` | `\| 약 2일` | `관련 사례: 비영리 단체 리팩터링, 기업 홈페이지` |
| `06` | `유지보수` | `오픈 후 문구, 이미지 수정과 오류 대응` | `월 20만 원` | `월 10만 원부터` | `\| 요청 후 1~2일 내 반영` | `관련 사례: 비영리 단체 (오픈 후 2년 이상 운영 지원)` |

(기간 칸 문구는 앞의 `| ` 포함 그대로입니다.)

- Service Note(그리드 아래 16, Caption/13 Medium muted): `기간은 자료를 받은 날부터 계산합니다. 예약, 신청 접수나 업무용 웹앱 같은 맞춤 개발은 상담 후 견적을 드립니다.`
- 숨김: 각 카드의 `Price / 정상가` 변형(특가 종료 후용, 예: `30만 원부터 | 약 3일`)과 `Need Check / 가격, 기간`. 정상가 변형은 콘텐츠 데이터에 `regularPriceText`로 보관만 하고 표시 안 함(제안).
- 브리프에 언급된 "2026년 12월 기준" 같은 문구는 Figma Overview에 **없습니다**. 넣지 않습니다.

### 1.5 Stack (데스크톱 14:778 / 모바일 16:376)
레퍼런스: `overview-desktop-stack.png`, `overview-mobile-stack.png`

SectionHeader: `Tech Stack` / `화면과 서버를 함께 다룹니다` / `화면(React, Next.js)과 서버(Node.js)를 함께 다루기 때문에 중간에 담당자가 바뀌지 않습니다.`

3열 카드(gap 16, 높이 stretch / 모바일 세로 gap 12). 카드: surface, 1px border, radius 16, padding 32(모바일 24), gap 20(모바일 16). 머리: 영문 Heading/20 + 한글 Caption/13 Medium muted, baseline 정렬 gap 8. 아래 Tag Default 묶음(flex wrap gap 8).
- `Front` `화면`: `React`, `Next.js`, `TypeScript`, `TanStack Query`, `MobX`, `Zustand`, `MUI`, `Tailwind CSS`, `Storybook`, `i18next`
- `Back` `서버`: `Node.js`, `NestJS`, `Next.js API`, `Prisma`, `PostgreSQL`, `Supabase`, `OpenAI API`
- `Ops` `배포, 운영`: `AWS (S3)`, `PM2, Nginx 배포`, `GitHub Actions`, `Vercel`, `Docker`

### 1.6 Trust (데스크톱 14:843 / 모바일 16:441)
레퍼런스: `overview-desktop-trust.png`, `overview-mobile-trust.png`

SectionHeader: `Track Record` / `확인할 수 있는 기록` / `회사와 외주에서 해 온 일을 숫자와 링크로 정리했습니다.`

**Trust Metrics** (3열 gap 16 / 모바일 세로 gap 12). MetricTile 변형:
1. 값 `1`(Inter Bold 48) + 단위 `인 전담` / 라벨 `기획 협의부터 화면, 서버, 관리자 페이지까지` / 근거 `기업 홈페이지 v1, v2`
2. 텍스트 값 `운영 중` (Noto Sans KR Bold 44 / lh 1.22 / -2%, accent) / 라벨 `지금도 라이브로 운영되는 사이트` / 근거 `biblesforkorea.org` (링크 제안: https://www.biblesforkorea.org)
3. 텍스트 값 `한/영/라오스어` (동일 44 Bold) / 라벨 `다국어 사이트와 업무용 웹앱 경험` / 근거 `기업 홈페이지(한/영), 국방 전시(한/영), 커피 ERP(한/라오스어)`
- 모바일에서 텍스트 값 크기는 스크린샷 기준으로 맞춤(350 폭에 `한/영/라오스어` 44px는 들어감, 3번 타일 높이 176).

**Trust List** (지표 아래 48, 3열 gap 16 / 모바일 세로 gap 12). 카드: surface, 1px border, radius 16, padding 28(모바일 24), gap 12, 제목 Heading/20, 본문 Body/16 muted.
1. `공공기관 민원관리(VOC) 시스템` / `SI 기업의 10명 이상 개발팀에서 프론트엔드 개발자로 참여했습니다.`
2. `온라인 검사 '이어하기' 개선` / `검사 중 새로고침, 재접속해도 이어서 진행하는 기능을 동료와 함께 구현했고, 이후 개선 작업에 참여했습니다.`
3. `기업 홈페이지 1인 구축, 개편` / `기획 협의부터 프론트, 백엔드, 관리자까지 첫 버전(v1)을 혼자 만들었고, v2 전면 개편까지 혼자 맡아 운영 중입니다.`

### 1.7 Testimonials: 숨김(74:428, 75:421). 만들지 않습니다.

### 1.8 Contact + Footer (데스크톱 14:883 / 모바일 16:480)
레퍼런스: `overview-desktop-contact.png`, `overview-mobile-contact.png`

**Contact Card**: bg --color-dark(#18181B), radius 24(모바일 20), padding 64(모바일 40 24). 데스크톱은 좌우 2단 gap 64(왼쪽 flex 1, 오른쪽 440 고정), 모바일은 세로 gap 32.
- Left (gap 24 / 모바일 16)
  - eyebrow Label/12 #93C5FD: `CONTACT`
  - 제목 Display/44 흰색(모바일 Display/32): `어떤 사이트가 필요하신지, 편하게 말씀해 주세요` (데스크톱은 `어떤 사이트가 필요하신지,` / `편하게 말씀해 주세요` 2줄)
  - 본문 Body/18 #A1A1AA(모바일 Body/16): `아직 정리가 안 되어 있어도 괜찮습니다. 만들고 싶은 것을 한두 줄로 보내 주시면, 필요한 기능과 일정을 같이 정리해 드립니다.`
  - 버튼 Primary + 화살표 `상담 요청하기 →` (데스크톱은 Left 맨 아래, **모바일은 카드 맨 아래 Right 다음, 폭 100%**). 링크 제안: `mailto:6810779s@naver.com`
- Right: 행 3개, 각 행 padding 18 0(모바일 16 0), 아래 1px #3F3F46, gap 6. 라벨 Caption/13 Medium #A1A1AA, 값 Body/16-Strong.
  - `이메일` / 값 흰색. Figma 다른 주소(gmail 계정, 공개 금지) → **사이트는 `6810779s@naver.com`**(0.2). `mailto:` 링크.
  - `GitHub` / 흰색 `github.com/6810779s` → https://github.com/6810779s (새 탭)
  - `응답 시간` / 값 `09:00 ~ 20:00` (색이 --color-text-muted #71717A로 다른 행보다 어둡게 지정돼 있음, Figma 그대로)
  - 숨김 행 `크몽`(14:900, 16:493): 표시 금지.

**Footer**: 카드 아래 48, border-top 1px --color-border, padding-top 24. Caption/12 muted: `© 2026 장은희 | 프론트엔드 중심 풀스택 개발자`
- 케이스 상세 페이지에는 Figma 푸터가 없습니다. 같은 푸터 재사용을 제안(추정).

---

## 2. 컴포넌트

모든 컴포넌트 hover/focus/active 상태는 **Figma에 정의 없음**. 아래 "제안 상태"는 추정입니다.

### 2.1 CTAButton (9:16)
- 공통: 높이 48, padding 12 24, radius 8, gap 8, Body/16-Strong(Bold 16/1.5/-0.3%), nowrap.
- Variant Primary: bg accent, 글자 흰색. Variant Secondary: bg surface, 1px border, 글자 text. (Secondary 라벨 폰트는 Primary와 동일하게 Bold 16으로 렌더됨)
- `Show arrow`: 라벨 뒤 `→` 텍스트 글리프(아이콘 아님).
- 제안 상태: Primary hover bg #1D4ED8(accent 한 단계 어둡게), Secondary hover bg --color-bg + border #D4D4D8, focus-visible 2px accent outline offset 2, 화살표 hover 시 translateX(2px).
- `<a>`로 구현(모두 링크 동작).

### 2.2 Tag (9:9)
- padding 4 12, radius full, Caption/13 Medium, nowrap, 높이 27.
- Default: bg --color-placeholder, 글자 muted. Accent: bg --color-accent-soft, 글자 accent.
- 정적 요소(링크 아님). hover 없음.
- `Tag/[확인 필요]`(흰 bg + 1px dashed muted 테두리) 변형은 **구현 금지**.

### 2.3 BrowserFrame (9:17)
- 컨테이너: surface, 1px border, radius 12, Shadow/Card, overflow hidden.
- Toolbar: padding 12 16, gap 16, border-bottom 1px. 왼쪽 Dots(42 x 10, 원 3개 지름 10, 간격 6; `public/assets/browser-dots.svg`), 가운데 URL Field(flex 1, bg --color-bg, radius 8, padding 4 12, Caption/12 muted, 가운데 정렬), 오른쪽 42 x 10 빈 spacer.
- Screen: 비율 1200:750(16:10), 이미지 object-fit cover, object-position top.
- **구현 방식(확정)**: 프레임(테두리, 툴바, 점 3개, URL 텍스트)은 HTML/CSS로 그리고, Screen 자리에 `public/assets`의 JPG를 넣습니다. JPG 파일은 **툴바를 잘라낸 화면 부분만** 들어 있습니다(가로:세로 약 1.6:1, 원본 2배 해상도). `object-fit: cover; object-position: top`.
- URL 텍스트는 케이스별로 다름(각 케이스 절에 기재).

### 2.4 MobileFrame (9:27)
- 원본 414 x 868(화면 390 x 844). bezel bg --color-text(#18181B), padding 원본 12(=414 기준), radius 원본 56, 화면 radius 44, 상단 가운데 Dynamic Island(약 110 x 32, radius 16, #18181B, top 24). 크기 변경 시 전체 비율 스케일.
- 사용처 크기: Overview 모바일 hero 257 x 538, 케이스 커버 280 x 587.
- 그림자 Shadow/Card를 스케일한 값.
- 이미지 파일(`*-cover-mobile.png`)은 **베젤과 Dynamic Island까지 포함한 프레임 전체 렌더, 바깥은 투명**(그림자 없음)이라 그대로 `<img>`로 쓰고 그림자만 CSS `filter: drop-shadow(...)`로 더합니다. CSS로 프레임을 또 그리지 마세요.

### 2.5 ProjectCard (9:63, Size S 384 / M 588 / L 792)
1.2절 참고. 제안 상태: hover 시 `translateY(-2px)` + 그림자 조금 진하게, 제목 accent. 카드 전체 `<a>`.

### 2.6 MetricTile (9:64)
- surface, 1px border, radius 16, padding 24, gap 8.
- ValueRow: baseline 정렬 gap 4. 값(Inter Bold 48/1.1/-3%, accent) + 단위(Noto Bold 24/1.4/-1%, accent). 텍스트 값 변형은 Noto Bold 44.
- 라벨 Body/16-Strong text, 근거 Caption/12 muted.

### 2.7 SectionHeader (9:70)
- 세로 gap 16. eyebrow Label/12 accent(uppercase, +8%) / 제목 Display/44(모바일 Display/32) / 설명 Body/18 muted(모바일 Body/16). `showDescription=false` 변형 있음(케이스 Tech points).
- Overview에서는 폭 100%, 케이스 페이지에서는 폭 720.

### 2.8 ProcessStep (9:74), 2.9 Service Card, 2.10 Stack Card, 2.11 Trust Card
각 섹션 절 참고. 모두 그림자 없는 surface 카드(1px border, radius 16).

### 2.12 Bento CTA bar, Contact Card, Case CTA block
1.2, 1.8, 3.1 참고.

### 2.13 Case Overview Table, PSR Card, Tech Point, Key Screen
3.1 참고.

---

## 3. 케이스 상세 페이지 (03 Case Studies)

Figma에는 **데스크톱 1440 프레임만** 있습니다. 모바일은 Overview 규칙으로 추정(5절).

권장 라우트: `/cases/01` ~ `/cases/06` (또는 slug: `nonprofit`, `corporate`, `defense-expo`, `coffee-erp`, `care-console`, `recruit`). 금지 단어 slug 금지.

### 3.1 공통 템플릿 (프레임 padding 120, 섹션 gap 120, bg --color-bg)

1. **Cover** (세로 gap 64)
   - Cover/Head (gap 20): eyebrow Label/12 accent `CASE 0N | 고객 분류` → 제목 Display/56 text → 요약 Body/18 muted(최대 폭 860) → Cover/Tags(flex wrap gap 8, 첫 태그 Accent, 나머지 Default)
   - Cover/Visual (1200 x 805 영역): BrowserFrame 폭 1080 왼쪽 위 + MobileFrame 280 x 587 오른쪽 아래(left 920, top 218)로 겹침. 모바일 이미지가 없는 케이스는 BrowserFrame만(케이스별 명시).
2. **Overview 표** (surface, 1px border, radius 16, padding 40). 행: padding 20 0, 행 사이 1px border-top, 가로 gap 40. 라벨 칸 200 고정(Caption/13 Medium muted), 값 칸 flex 1(Body/16 text, 여러 줄은 gap 10).
   - 행 순서: `고객 유형` / `기간` / `팀 구성` / `내 역할과 담당 범위`(불릿 목록) / `기술 스택`(Tag Default 묶음) / `라이브 링크`(Body/16 accent)
   - 불릿은 Figma에서 `•  ` (불릿 + 공백 2칸) 텍스트입니다. `<ul>` + 커스텀 불릿으로 구현해도 됩니다.
3. **Problem-Solution-Result** (3열 gap 24, 높이 stretch). 카드 padding 32, gap 16, radius 16, 1px border.
   - PROBLEM, SOLUTION: bg surface, 라벨 Label/12 **muted**, 제목 Heading/20 text, 본문 Body/16 **text**.
   - RESULT: bg --color-accent-soft, 라벨 Label/12 **accent**.
4. **Key screens** (gap 48): SectionHeader(폭 720) eyebrow `Key screens` 제목 `주요 화면` + 설명(케이스별) → Screen/Main(BrowserFrame 폭 1200 + 캡션) → Screen/Grid(2열 gap 40, 각 BrowserFrame + 캡션). 캡션 Caption/13 Medium muted, 프레임 아래 16.
5. **Tech points** (gap 48): SectionHeader(설명 없음) `Tech points` / `이렇게 만들었습니다` → 3열 gap 40. 각 항목: 위 2px solid --color-text 선, padding-top 24, gap 12. 번호 Inter Bold 28 accent, 제목 Heading/20, 본문 Body/16 muted.
6. **CTA block**: bg #18181B, radius 24, padding 64, gap 24. 제목 Display/32 흰색, 부제 Body/18 rgba(255,255,255,.7), 버튼 Primary + 화살표 `비슷한 프로젝트 상담하기 →`(모든 케이스 동일). 링크 제안: Overview `#contact`.
7. **Footnote**: Caption/12 muted, 1200 폭. `근거: ...` 문장(케이스별).

### 3.2 Case 01 (14:58) 비영리 단체 홈페이지, 블로그
레퍼런스: `case01-top.png`, `case01-bottom.png`
- eyebrow `CASE 01 | 비영리 단체`
- 제목 `Bibles for Korea 홈페이지, 블로그`
- 요약 `운영진이 개발자 없이 직접 글과 자료를 올리는 비영리 단체 홈페이지를 혼자 만들고, 오픈 후 2025년까지 개선을 이어갔습니다.`
- 태그: `홈페이지`(Accent), `블로그 + 관리자 CMS`, `1인 개발` (네 번째 `Tag/[확인 필요]` 14:71 숨김)
- Cover/Visual: BrowserFrame URL `www.biblesforkorea.org` → `case01-cover-desktop.jpg`, MobileFrame → `case01-cover-mobile.png`
- Overview 표
  - 고객 유형: `비영리 단체 (성경, 도서 자료 배포)`
  - 기간: `2022.10 개발 시작 → 2023.03 공개 기능 완성 → 2023.09, 2025.01 개선 작업 (커밋 기준)`
  - 팀 구성: `1인 개발 — 전체 162커밋 중 161커밋 본인 (나머지 1커밋은 고객 측 신청 폼 주소 변경)`
    - 아래 점선 태그 `프론트엔드 1인 담당 (서버, 호스팅은 별도)`(14:101)는 Figma에서 **보이는 상태지만 [확인 필요] 표시용**입니다. **표시 금지**, 콘텐츠 파일에 `TODO:`로 남기세요.
  - 내 역할과 담당 범위:
    - `공개 화면: 홈, 단체 소개(연혁 더보기), 성경 소개, 소책자 다운로드, 후원, 404 페이지`
    - `블로그: 카테고리, 검색, 페이지 이동, 글 상세, 공유`
    - `관리자: 로그인, 글 목록, 필터, 글쓰기, 수정(에디터, 대표 이미지 미리보기, 이미지 업로드, 카테고리)`
    - `검색 노출용 메타 태그, 카카오톡, 페이스북 공유`
    - `오픈 후 개선: 2023.09 코드 정리, 2025.01 상태 관리 방식 교체`
  - 기술 스택: `React`, `TypeScript`, `SCSS`, `Quill 에디터`, `Redux Toolkit → MobX`, `react-helmet-async`
  - 라이브 링크: `https://www.biblesforkorea.org` (링크)
- PROBLEM: `글 올릴 때마다 개발자를 부를 수는 없었습니다` / `단체 소개, 성경, 소책자 배포, 블로그 소식을 한 곳에서 보여줄 홈페이지가 필요했습니다. 글이 자주 올라오는데 그때마다 개발자에게 부탁할 수는 없었습니다.`
- SOLUTION: `운영진이 직접 쓰는 홈페이지와 관리자 페이지` / `PC, 태블릿, 휴대폰 어디서 봐도 깨지지 않는 홈페이지를 만들고, 운영진이 직접 글을 쓰고 사진을 넣고 카테고리를 고를 수 있는 관리자 페이지를 붙였습니다. 소책자는 동의 확인 후 PDF, EPUB로 바로 받게 하고, 블로그 글은 카카오톡, 페이스북으로 바로 공유되게 했습니다.`
- RESULT: `지금도 운영 중, 2025년까지 개선` / `사이트는 지금도 biblesforkorea.org에서 운영 중이며, 오픈 후에도 메뉴 추가(온라인 성경, 2023.08)와 코드 정리(2023.09, 2025.01)를 이어서 맡았습니다.` (Todo 영역의 `Tag/[확인 필요]` 14:145 숨김. 빈 29px 영역은 만들지 않아도 됨)
- Key screens 설명: `공개 페이지를 그대로 캡처했습니다. 휴대폰에서도 같은 내용이 보입니다.`
  - Main: URL `www.biblesforkorea.org/blog` → `case01-key-main.jpg` / 캡션 `블로그 목록 — 카테고리를 고르고 검색하면 원하는 글만 모아 봅니다`
  - Grid 1: URL `www.biblesforkorea.org/books` → `case01-key-1.jpg` / `소책자 — 동의 확인 창을 거쳐 PDF, EPUB를 바로 내려받습니다`
  - Grid 2: URL `www.biblesforkorea.org/free-bible` → `case01-key-2.jpg` / `성경 소개 — 스터디 바이블 소개와 주문 버튼`
- Tech points
  - `01` `개발자 없이 글을 올리는 관리자 페이지` / `글쓰기 화면에서 사진을 넣고 미리보기로 확인한 뒤 올립니다. 미래 날짜를 잘못 고르지 않도록 막고, 수정할 때는 처음 쓴 날짜를 그대로 불러옵니다.`
  - `02` `공유하면 예쁘게 보이는 글` / `카카오톡으로 보내면 제목, 설명, 썸네일이 함께 뜨도록 설정했고, 검색엔진과 SNS에서 읽는 정보(메타 태그)도 페이지마다 넣었습니다.`
  - `03` `오래 쓸 수 있게 정리한 코드` / `오픈 후 불필요한 코드를 걷어내고 구조를 정리해(2023.09), 이후 기능을 추가할 때 다른 곳이 깨지지 않게 했습니다.`
- CTA: `직접 글을 올리고 고칠 수 있는 홈페이지가 필요하신가요?` / `만들고 싶은 것을 한두 줄로 보내 주세요.`
- Footnote: `근거: 고객사 저장소 커밋 기록(본인 161/162, 2022.10–2025.01) | 라이브 사이트 접속 확인(2026-12-09) | 화면은 라이브 공개 페이지 캡처(관리자 글쓰기, 글 상세 화면은 캡처 없음)`

### 3.3 Case 02 (14:328) 기업 홈페이지 + 채용 + 관리자
(Figma 프레임 이름에 회사명이 들어 있으니 옮기지 마세요.) 레퍼런스: `case02-top.png`, `case02-bottom.png`
- eyebrow `CASE 02 | IT 서비스 기업`
- 제목 `기업 홈페이지 | 채용 지원 시스템`
- 요약 `한/영 기업 홈페이지, 지원자가 직접 쓰는 채용 지원서, 담당자가 쓰는 관리자 페이지까지 첫 버전(v1) 구축부터 v2 전면 개편까지 기획 협의, 프론트, 백엔드를 혼자 맡았습니다.`
- 태그: `기업 홈페이지`(Accent), `채용 지원 시스템`, `관리자 CMS`, `한/영 다국어`
- Cover/Visual: BrowserFrame URL `example.com/main` → `case02-cover-desktop.jpg`, MobileFrame → `case02-cover-mobile.png`. 프레임 위 dashed pill `Need Check / 공개 동의`(77:407, 77:409) 표시 금지.
- Overview 표
  - 고객 유형: `재직 중인 IT 서비스 기업 (사내 프로젝트)`
  - 기간: `2025.07 ~ 2026.07 (v1 구축 2025.07 ~ 2026.04, v2 전면 개편 2026.04 ~ 2026.07)`
  - 팀 구성: `개발 1인(본인) — v1 구축과 v2 전면 개편 모두`
  - 내 역할과 담당 범위:
    - `v1 구축과 v2 전면 개편의 화면과 서버 전부(기획 협의, 프론트, 백엔드, 관리자)`
    - `메인, 회사 소개, 서비스, 미디어센터, 문의 반응형 화면과 애니메이션, 한/영 다국어`
    - `관리자: 회사 소개, 팀, 뉴스, 미디어, 유튜브, 번역 문구, 채용 관리`
    - `채용: 공고, 지원자 회원가입, 지원서(임시저장, 제출, 취소, 확인 메일, 첨부파일 업로드)`
    - `문의 메일 연동, sitemap, robots, 검색 콘솔 등록, www 주소 통일, 자동 배포`
  - 기술 스택: `Next.js`, `TypeScript`, `Prisma`, `PostgreSQL`, `NextAuth`, `i18next`, `AWS S3`, `PM2, Nginx`, `GitHub Actions`
  - 라이브 링크: `비공개 (고객사 요청)` (accent 색 텍스트지만 링크 아님. 일반 텍스트로)
- PROBLEM: `채용은 이메일로, 영어 페이지는 없었습니다` / `회사 소개와 서비스, 뉴스, 채용을 한 곳에서 보여줄 홈페이지가 필요했고, 해외 고객을 위해 영어 버전도 있어야 했습니다. 채용 지원은 이메일로 따로 받고 있어 지원서 정리와 안내 메일이 번거로웠습니다.`
- SOLUTION: `한/영 홈페이지 + 지원서 + 관리자 페이지` / `한/영 전환이 되는 반응형 홈페이지를 만들고, 뉴스, 팀 소개, 채용 공고, 번역 문구까지 담당자가 관리자 페이지에서 직접 바꾸도록 했습니다. 지원자는 사이트에서 회원가입 후 지원서를 쓰다가 임시저장하고 나중에 이어 쓸 수 있으며, 제출, 취소 때마다 확인 메일이 자동으로 갑니다.`
- RESULT: `v1 오픈 후 v2로 전면 개편해 운영 중` / `v1을 자체 도메인에 오픈하며 사이트맵, robots 설정, www 주소 통일, 자동 배포까지 마쳤고, 이후 v2로 전면 개편해 지금 운영 중입니다.`
  - 아래 점선 태그 `지원서 접수 몇 백 건`(14:425)은 Figma에서 보이지만 [확인 필요] 표시용. **표시 금지**, `TODO:`.
- Key screens 설명: `지금 운영 중인 v2 공개 페이지와, v2 관리자 화면을 로컬에서 실행해 캡처했습니다. 관리자 화면의 글과 이미지는 모두 예시 데이터입니다.`
  - Main: URL `관리자 v2 | 연혁 관리` → `case02-key-main.jpg` / `연혁 관리 (v2 관리자) — 연도별 대표 이미지와 월별 성과를 한/영으로 입력하고 실제 화면처럼 미리보기 (예시 데이터)`
  - Grid A1: URL `관리자 v2 | 뉴스 편집` → `case02-key-1.jpg` / `뉴스 작성 — 한글, 영어 버전을 한 화면에서 쓰고 메인 노출까지 설정`
  - Grid A2: URL `관리자 v2 | 뉴스 목록` → `case02-key-2.jpg` / `뉴스 관리 — 뉴스와 공지를 탭, 검색, 임시저장 필터로 관리`
  - Grid B1: URL `example.com/career/benefit` → `case02-key-3.jpg` / `채용 안내 — 채용 프로세스와 직무 소개 (운영 중인 공개 페이지)`
  - Grid B2: URL `example.com/en/main` → `case02-key-4.jpg` / `영문 메인 — 버튼 하나로 한국어, 영어 전환`
  - (Grid가 2행입니다. 각 프레임 위 dashed pill 77:411~77:419 표시 금지)
- Tech points
  - `01` `지원자가 중간에 나가도 이어 쓰는 지원서` / `임시저장, 뒤로가기 확인 창, 날짜, 이름, 경력 입력 검사를 넣어 잘못된 지원서가 들어오지 않게 했고, 제출, 취소 확인 메일이 자동으로 나갑니다. 사파리 브라우저에서 날짜가 이상하게 저장되던 문제도 고쳤습니다.`
  - `02` `번역까지 관리자에서` / `한/영 문구를 관리자 페이지에서 직접 바꿀 수 있어, 영어 문장 하나 고치려고 개발자를 부를 필요가 없습니다.`
  - `03` `검색에 잘 잡히고, 수정은 빠르게` / `사이트맵, robots, 언어별 주소 설정, 구글 검색 콘솔 등록, 루트 도메인과 www 주소 통일을 했고, 코드 반영 시 자동으로 배포되도록 만들었습니다.`
- CTA: `회사 홈페이지에 채용, 문의 접수까지 붙이고 싶으신가요?` / `지금 쓰는 방식을 알려 주시면 맞춰서 정리해 드립니다.`
- Footnote: `근거: 회사 저장소 커밋 기록(v1 2025.07–2026.04, v2 전면 개편 2026.04–2026.07) | 라이브 사이트 접속 확인(2026-12-09) | 화면은 운영 중인 v2 공개 페이지와 로컬 실행 v2 관리자(데이터는 예시)`

### 3.4 Case 03 (14:614) 커피 농가 관리 ERP
레퍼런스: `case03-top.png`, `case03-bottom.png`
- eyebrow `CASE 03 | 커피 로스팅 기업`
- 제목 `커피 농가 관리 ERP`
- 요약 `라오스 커피 농가의 농부, 면장, 나무 거래, 수매 기록을 한국 본사와 현지 직원이 함께 관리하는 업무용 웹입니다.`
- 태그: `업무용 관리 시스템(ERP)`(Accent), `한국어, 라오스어`, `프론트엔드 2인 협업`
- Cover/Visual: **BrowserFrame만**, 폭 1200(영역 1200 x 800), URL `coffee-erp | 로컬 실행 / 더미 데이터` → `case03-cover-desktop.jpg`. MobileFrame 없음.
- Overview 표 (이 케이스는 행이 하나 더 있음: `동료 담당 (구분)`)
  - 고객 유형: `커피 로스팅 기업 (라오스 현지 농가 운영)`
  - 기간: `본인 참여 2025.03 ~ 2025.07 (커밋 기준, 약 3.5개월). 프로젝트는 이후에도 다른 개발자가 이어감`
  - 팀 구성: `프론트엔드 2명 (본인 + 동료 1명). 서버, API는 백엔드 개발자 담당(본인은 프론트엔드)`
  - 내 역할과 담당 범위:
    - `초기 세팅: 코드 규칙 자동 검사, 커밋 전 검사, 디자인 테마, 색상`
    - `공통 입력 부품: 입력칸, 선택, 파일 첨부, 사진 추가, 날짜 선택, 긴 글 입력`
    - `화면: 면장 목록, 상세, 등록, 수정, 농부 목록, 상세, 등록, 부관리자 목록, 상세, 수정`
    - `화면: 지역, 섹션 목록, 등록, 나무 수령 목록, 등록, 수매 등록`
    - `위 화면의 서버 연동과 "등록 → 승인 요청" 생성 연동`
  - 동료 담당 (구분): `로그인, 승인, 거절 처리 화면, 한국어/라오스어 전환, 구글 지도`
  - 기술 스택: `React 19`, `TypeScript`, `Vite`, `MUI`, `TanStack Query`, `react-hook-form`, `i18next (동료)`, `Google Maps (동료)`
  - 라이브 링크: `없음 (사내용, 비공개 서버)` (이 케이스만 값 색이 --color-text)
- PROBLEM: `현장 기록이 엑셀과 메신저에 흩어져 있었습니다` / `라오스 현지 농부와 마을 책임자(면장), 커피나무 지급, 수매 기록이 엑셀과 메신저로 흩어져 있어 한국 본사가 현지 상황을 바로 확인하기 어려웠습니다.`
- SOLUTION: `등록하면 본사에 승인 요청이 가는 구조` / `현지 직원이 농부, 나무 수령, 수매 내역을 등록하면 본사에 승인 요청이 올라가는 구조의 관리 화면을 만들었습니다. 저는 등록, 목록, 상세 화면과 모든 화면이 같은 모양으로 쓰는 입력 부품을 맡아, 화면이 늘어도 일관되게 보이고 빠르게 추가되도록 했습니다.`
- RESULT: `핵심 등록 화면을 약 3.5개월 동안 완성` / `농부, 면장, 지역, 나무 거래, 수매까지 핵심 등록 화면을 약 3.5개월 동안 완성해 넘겼고, 이후 동료가 승인 처리, 다국어 화면을 이어 붙였습니다.`
  - 점선 태그 `농부들이 실제로 잘 사용 중`(14:709) 보이는 상태지만 [확인 필요]. **표시 금지**, `TODO:`.
- Key screens 설명: `공개 주소가 없는 사내 시스템이라 로컬에서 더미 데이터로 실행해 캡처했습니다.`
  - Main: URL `coffee-erp | /village-heads/register` → `case03-key-main.jpg` / `면장 등록 — 공통 입력 부품(입력칸, 선택, 사진, 계좌)으로 만든 화면. 저장하면 본사 승인 요청으로 올라갑니다`
  - Grid 1: URL `coffee-erp | /village-heads/trees-transactions` → `case03-key-1.jpg` / `나무 수령 목록 — 농부, 품종, 수량, 일자를 한눈에`
  - Grid 2: URL `coffee-erp | /village-heads/farmers` → `case03-key-2.jpg` (화면 이미지는 커버와 같은 캡처) / `농부 목록 — 이름, 소속 면장, 섹션별로 농부 정보를 한눈에`
- Tech points
  - `01` `한 번 만든 입력칸을 모든 화면에서 재사용` / `입력칸, 날짜 선택, 사진 첨부를 공통 부품으로 먼저 만들어, 새 화면을 빨리 만들 수 있고 화면마다 모양이 달라지지 않습니다.`
  - `02` `등록하면 바로 승인 요청` / `현지 직원이 등록한 정보가 본사 승인을 거쳐야 확정되도록 연결해, 잘못된 기록이 바로 반영되지 않습니다.`
  - `03` `실수를 줄이는 개발 환경` / `코드를 저장, 커밋할 때 형식과 쓰지 않는 코드를 자동 검사하도록 처음부터 설정해, 두 명이 함께 작업해도 코드가 엉키지 않았습니다.`
- CTA: `엑셀로 관리하던 업무를 웹으로 옮기고 싶으신가요?` / `지금 쓰는 표를 보여 주시면 필요한 화면부터 정리해 드립니다.`
- Footnote: `근거: 고객사 프론트엔드 저장소 커밋 기록(본인 2025.03–2025.07, 동료 커밋과 구분) | 서버 저장소는 백엔드 개발자 커밋(본인 0) | 화면은 로컬 실행 + 더미 데이터 캡처(실제 농부 정보, 서버 주소 없음)`

### 3.5 Case 04 (14:917) 온라인 국방 전시회
레퍼런스: `case04-top.png`, `case04-bottom.png`

Figma 스타일 차이(이 케이스만): Overview 표 구분선이 행 아래(border-bottom, 마지막 행 제외), RESULT 카드 테두리가 accent, Tech points 위 선이 1px --color-border, CTA 부제 색 #A1A1AA. **구현은 공통 템플릿(3.1)으로 통일 권장**(Figma 편집 흔적으로 판단, 추정). 원본을 따르려면 이 메모대로.

- eyebrow `CASE 04 | 전시, 행사 플랫폼 운영사`
- 제목 `온라인 국방 전시회`
- 요약(최대 폭 880) `국방 전시 자료와 부품, 기업 정보를 조건별로 찾아보는 한/영 전시 사이트의 화면을 약 4주 동안 전담했습니다.`
- 태그: `한/영 다국어`(Accent), `반응형`, `검색, 필터`
- Cover/Visual: BrowserFrame 1080, URL `defense-expo | 로컬 실행 / 더미 데이터` → `case04-cover-desktop.jpg` + MobileFrame → `case04-cover-mobile.png`
- Overview 표
  - 고객 유형: `전시, 행사 플랫폼 운영사 (온라인 국방 전시회)`
  - 기간: `2024.12.28 ~ 2025.01.21 | 약 4주 (본인 커밋 기준, 핵심 화면은 01.15까지 완성)` (아래 빈 Todo 29px 영역은 만들지 않음)
  - 팀 구성: `프론트엔드 1인(본인). 서버, 콘텐츠, 이미지는 고객사 측, 오픈 후 추가 페이지, 분석 도구 삽입은 다른 개발자`
  - 내 역할과 담당 범위: 첫 줄 Bold `프론트엔드 화면 전담` 후 불릿
    - `초기 개발 환경과 전체 레이아웃`
    - `메인 홈, 국군 박물관, 사이트 소개, 오늘의 군사용어`
    - `조건 검색(필터, 갤러리 보기, 검색어 자동 완성), 부품 목록`
    - `자료 상세(탭, 사진, 사양, 위치), 사이트맵 검색`
    - `한/영 전환, 전 페이지 반응형, 로고, 파비콘 교체`
  - 기술 스택: `React`, `TypeScript`, `Vite`, `MUI`, `i18next`
  - 라이브 링크: `없음 — 기존 주소가 현재 다른 사이트로 연결됨. 화면은 로컬 실행 + 더미 데이터로 캡처` (text 색)
- PROBLEM: `자료는 많은데 찾기 어렵고, 한국어뿐` / `오프라인 국방 전시의 자료, 부품, 기업 정보를 온라인에서도 찾아볼 수 있어야 했고, 해외 방문자를 위해 영어도 필요했습니다. 자료 종류가 많아 원하는 항목을 빨리 찾게 하는 것이 핵심이었습니다.`
- SOLUTION: `좁혀 가는 검색 + 탭으로 나눈 상세` / `분류, 조건을 골라 좁혀 가는 검색 화면과 사진 위주 갤러리 보기, 검색어 자동 완성을 만들고, 자료마다 사진, 사양, 기업 정보를 탭으로 나눈 상세 화면을 붙였습니다. 모든 화면에 한/영 전환과 휴대폰 화면 대응을 넣었습니다.`
- RESULT: 제목 2줄 `약 4주 만에` / `검색, 상세, 다국어, 반응형 인계` / 본문 `약 4주 만에 검색, 상세, 다국어, 반응형까지 갖춘 프론트엔드를 넘겼고, 고객사는 이 위에 페이지를 추가하며 운영을 이어갔습니다.`
  - 점선 태그 `여러 방산업체 추가 계약으로 이어졌다고 전해 들음`(25:384) 보이는 상태지만 [확인 필요]. **표시 금지**, `TODO:`.
- Key screens 설명: `모든 화면은 로컬 실행 + 가상 업체, 제품 더미 데이터로 캡처했습니다.`
  - Main: URL `defense-expo | /resource/소형정찰드론` → `case04-key-main.jpg` / `자료 상세 — 사진, 사양, 기업 정보를 탭으로 나눠 한 화면에`
  - Grid A1: URL `defense-expo | /resource/소형정찰드론` → `case04-key-1.jpg` / `상세 하단 탭 — 제조사, 분류, 부품, 키워드로 연결된 자료 이어 보기`
  - Grid A2: URL `defense-expo | /facet/Company` → `case04-key-2.jpg` / `영문 화면 — 버튼 하나로 전체 사이트가 영어로`
  - Grid B1: URL `defense-expo | /` → `case04-key-3.jpg` / `메인 홈 — 전시 소개와 주요 서비스 바로가기`
  - Grid B2: **Mobile Pair** 블록(bg --color-placeholder, radius 12, padding 24 0, 가운데 정렬, gap 32) 안에 MobileFrame 2개(각 약 174 x 365) → `case04-key-mobile-pair.jpg`(블록 전체 렌더) / `휴대폰 화면 — 홈과 조건 검색을 휴대폰 크기에 맞춰 다시 배치`
- Tech points
  - `01` `많은 자료에서 원하는 것만 빠르게` / `조건을 바꿀 때마다 결과가 바로 바뀌고, 검색창은 입력 중에 후보를 보여 줍니다. 조건이 바뀌었는데 결과가 그대로이던 문제도 잡았습니다.`
  - `02` `한 번에 만든 한/영 사이트` / `화면 문구를 언어별 파일로 분리해, 버튼 하나로 전체 사이트 언어가 바뀌고 나중에 문구만 따로 고칠 수 있습니다.`
  - `03` `휴대폰에서도 같은 정보` / `홈, 검색, 갤러리, 상세를 모두 휴대폰 크기에 맞춰 다시 배치했습니다.`
- CTA: `자료가 많은 사이트, 해외 방문자용 영어 버전이 필요하신가요?` / `어떤 자료를 보여 주고 싶은지 알려 주세요.`
- Footnote: `근거: 고객사 저장소 커밋 기록(본인 49커밋, 2024-12-28 ~ 2025-01-21)과 화면 라우트 | 캡처는 로컬 실행 + 목업 API 응답(가상 업체, 제품)`

### 3.6 Case 05 (16:751) 돌봄 기관 관리자 콘솔 + AI 리포트
레퍼런스: `case05-top.png`, `case05-bottom.png`. 스타일 차이는 Case 04와 같음(표 border-bottom, RESULT accent 테두리, Tech 1px border 선, CTA 부제 #A1A1AA). 통일 권장.
- eyebrow `CASE 05 | 돌봄 서비스 (사내 제품)`
- 제목 `돌봄 기관 관리자 콘솔 + AI 돌봄 리포트`
- 요약(최대 폭 880) `요양 기관 관리자가 보호사 근태, 어르신 등록, 공지, 교육자료, AI 돌봄 리포트를 한곳에서 관리하는 웹 콘솔을 만들고, 리포트 서버 기능 일부를 함께 개발했습니다.`
- 태그: `관리자 콘솔`(Accent), `AI 리포트`, `권한별 메뉴`
- Cover/Visual: **BrowserFrame만**, 1200 x 800, URL `care-console | 로컬 실행 / 더미 데이터` → `case05-cover-desktop.jpg`. dashed pill 77:421 표시 금지.
- Overview 표
  - 고객 유형: `사내 서비스 — 요양 기관, 보호자, 보호사를 잇는 돌봄 기록 서비스`
  - 기간: `웹 2025.09 ~ 2025.12 | 서버 2025.10 ~ 2025.12 (커밋 기준, 약 3개월)`
  - 팀 구성: 두 줄
    - `웹 화면 1인(본인, 웹 커밋 전부). 서버는 본인 + 동료 2~3명`
    - `동료 담당: 서버 기본 구조, 로그인 인증, 문자, 푸시 발송 기반, AI 리포트 시스템 기본 구조, 초대장 딥링크, Docker 구성`
  - 내 역할과 담당 범위: Bold 소제목 2개 + 불릿
    - **`웹 (화면 전체)`**
      - `화면 구조(상단, 좌측 메뉴), 권한별 메뉴 제한`
      - `로그인, 회원가입, 카카오 로그인, 자동 로그인`
      - `홈 대시보드, 보호사 관리, 근태, 어르신 등록, 목록, 가입 승인, 사용자 관리, 기관 설정`
      - `공지사항, 교육자료(파일 업로드, 다운로드), 리포트, 교육, 긴급호출 통계, AI 리포트 목록`
      - `Storybook 공통 부품 문서화`
    - **`서버 (일부)`**
      - `보호사 근태 API, 리포트 통계 API, AI 리포트 목록, PDF 다운로드`
      - `음성 기록 → 텍스트 변환(STT) 로직, AI 분석 프롬프트 개선, 기록 수정 시 리포트 다시 만들기`
      - `공지, 교육자료 푸시 알림, 초대 링크 생성, 발송, 테스트 코드`
  - 기술 스택: `React`, `TypeScript`, `Vite`, `Tailwind`, `Storybook`, `NestJS`, `Prisma`, `OpenAI API`, `BullMQ`
  - 라이브 링크: `없음 — 기관 전용 서비스(로그인 필요). 화면은 로컬 실행 + 더미 데이터로 캡처`
- PROBLEM: `여러 도구에 흩어진 기관 업무` / `요양 기관 관리자는 보호사 출퇴근, 어르신 정보, 보호자 안내, 교육 이수를 여러 도구로 따로 챙기고 있었습니다. 보호사가 남긴 돌봄 기록도 관리자가 일일이 읽어야 해 정리에 시간이 들었습니다.`
- SOLUTION: `한 화면 콘솔 + 음성 기록 AI 요약` / `관리자가 한 화면에서 근태, 어르신, 공지, 교육자료를 관리하고, 권한(기관 관리자/전체 관리자)에 따라 보이는 메뉴가 달라지는 웹 콘솔을 만들었습니다. 서버에서는 보호사의 음성 기록을 글로 바꾸고 AI가 요약한 돌봄 리포트를 만들어, 관리자가 목록에서 보고 PDF로 내려받을 수 있게 했습니다.`
- RESULT: `약 3개월 만에 콘솔 전체 + AI 리포트 흐름 완성` / `기관용 웹 콘솔 전체와 AI 리포트 조회, 통계 흐름을 약 3개월 만에 완성했습니다.`
  - 점선 태그 `현재 사용 중, 2개 기관에서 활용 중 (추정치, 확인 후 조정)`(25:390) 보이는 상태지만 [확인 필요]. **표시 금지**, `TODO:`.
- Key screens 설명: `모든 화면은 로컬 실행 + 더미 데이터(가명, 가짜 연락처)로 캡처했습니다.`
  - Main: URL `care-console | /caregiver-manage` → `case05-key-main.jpg` / `보호사 근태 관리 — 출근, 퇴근, 조퇴 현황과 근태 정정 요청 처리`
  - Grid A1: URL `care-console | /senior-manage` → `case05-key-1.jpg` / `어르신 등록, 목록 — 등록하고 보호자 초대까지 한 화면에서`
  - Grid A2: URL `care-console | /report/emergency-statistic` → `case05-key-2.jpg` / `긴급 호출 통계 — 유형별, 일별 호출 현황과 호출 목록`
  - Grid B1: URL `care-console | /report/ai-statistic` → `case05-key-3.jpg` / `AI 돌봄 리포트 — 기간별 추이와 리포트 목록, PDF로 내려받기`
  - Grid B2: **이미지 없는 Text Card**(HTML로 구현): surface, 1px border, radius 12, 높이 412, padding 40 48, 세로 가운데 정렬 gap 16, 그림자.
    - eyebrow Label/12 accent `Component docs`
    - 제목 Heading/20 `공통 부품 문서 (Storybook)`
    - 본문 Body/16 muted `버튼, 칩, 표, 모달 같은 화면 부품을 Storybook에 문서로 정리했습니다. 새 화면을 만들 때 이미 만든 부품을 그대로 가져다 써서, 화면이 늘어도 모양이 흩어지지 않습니다.`
    - Tag Default: `버튼`, `칩`, `표`, `모달`, `공통 레이아웃`
    - 캡션 `공통 부품 문서 — 같은 부품을 문서로 남겨 새 화면에서 재사용`
  - 각 프레임 위 dashed pill 77:423~77:429 표시 금지.
- Tech points
  - `01` `권한에 맞는 화면만` / `기관 관리자와 전체 관리자가 같은 사이트를 쓰지만, 각자 볼 수 있는 메뉴와 데이터만 보이도록 나눴습니다. 로그아웃하면 화면에 남은 정보도 모두 지웁니다.`
  - `02` `음성 기록 → AI 요약 리포트` / `보호사가 남긴 음성을 글로 바꾸고 AI가 요약하도록 연결했고, 기록이 수정되면 리포트도 다시 만들어집니다. 관리자는 PDF로 내려받아 보호자에게 전달할 수 있습니다.`
  - `03` `부품을 문서로 남겨 빠르게` / `화면 부품을 Storybook에 정리해 두어, 새 화면을 만들 때 같은 모양을 빠르게 재사용합니다.`
- CTA: `매일 반복되는 직원 관리, 기록 정리, 웹으로 줄이고 싶으신가요?` / `지금 하는 방식을 알려 주시면 화면부터 같이 그려 드립니다.`
- Footnote: `근거: 웹, 서버 저장소 커밋 기록(웹 189커밋 전부 본인, 2025-09 ~ 2025-12 / 서버 본인 커밋 2025-10 ~ 2025-12) | 캡처는 로컬 실행 + 목업 응답(가명, 더미 수치, 실제 기관, 어르신 정보 없음)`

### 3.7 Case 06 (17:305) 모집, 신청, 팀 배정 서비스 (내전 팀 밸런서)
레퍼런스: `case06-top.png`, `case06-bottom.png`. 스타일 차이는 Case 04와 같음. 통일 권장.
- eyebrow `CASE 06 | 게임 커뮤니티 (외주 실서비스)`
- 제목 `내전 팀 밸런서`
- 요약(최대 폭 880) `큰 게임 클랜이 카카오톡으로 하던 경기 모집, 신청, 팀 짜기, 공지를 웹 한 곳으로 옮긴 서비스를 기획부터 배포까지 혼자 만들었습니다.`
- 태그: `기획~배포 1인`(Accent), `자동 팀 배정`, `권한 관리`
- Cover/Visual: BrowserFrame **폭 1000**, URL `naejeon | 로컬 실행 / 더미 데이터` → `case06-cover-desktop.jpg` + MobileFrame(left 920, top 218) → `case06-cover-mobile.png`
- Overview 표
  - 고객 유형: `게임 커뮤니티 (클랜 회원 약 460명 대상으로 기획) — 본인이 직접 기획한 실서비스`
  - 기간: `2026.11 (저장소 커밋 2026-11-26 ~ 11-30, PR 단위 병합)` (빈 Todo 영역 무시)
  - 팀 구성: `1인 — 커밋 전부 본인, PR #2~#64 병합`
  - 내 역할과 담당 범위: Bold `기획부터 배포까지 전부` 후 불릿
    - `기획서, 요구사항, 화면 흐름 작성`
    - `화면 전체: 가입, 승인 대기, 방, 경기 만들기, 신청서, 마감, 팀 배정 보드, 공지 복사, 알림, 변경 기록, 관리자`
    - `데이터베이스 설계와 접근 권한 규칙, 서버 함수`
    - `자동 테스트, 자동 검사(CI), 보안 점검, 배포`
    - `사용성 개선 4차례(UX v1~v4)`
  - 기술 스택: `React 19`, `TypeScript`, `Vite`, `Tailwind CSS`, `TanStack Query`, `Supabase`, `Vercel`, `GitHub Actions`
  - 라이브 링크: 두 줄. 1) accent 링크 `naejeon-team-balancer.vercel.app` (href `https://naejeon-team-balancer.vercel.app`, 새 탭) 2) text 색 `로그인 필요. 아래 화면은 로컬 실행 + 가상 닉네임 데모 데이터로 캡처`
- PROBLEM: `카톡 투표, 댓글로 손으로 짜던 팀` / `커뮤니티 관리자가 경기 때마다 카카오톡 투표로 참가자를 받고, 댓글로 실력 점수를 다시 받고, 명단을 정리해 손으로 팀을 짜고 공지를 썼습니다. 댓글 형식이 제각각이라 다시 받는 일이 잦았고, 마감 후 추가, 불참은 개인 메시지로 따로 챙겨야 했습니다.`
- SOLUTION: 제목 2줄 `신청 → 자동 마감 →` / `버튼 한 번에 팀 배정` / 본문 `회원이 직접 신청하면 신청 기간이 끝날 때 자동으로 잠기고, 실력 점수는 회원 정보에 한 번만 저장되게 했습니다. 관리자는 마감된 명단으로 버튼 한 번에 실력이 고른 팀을 만들고, 완성된 공지 문구를 복사해 바로 올립니다. 여러 관리자가 각자 맡은 모임을 섞이지 않게 운영하도록 권한도 나눴습니다.`
- RESULT: `실서비스 배포, 화면, 문구 네 차례 개선` / `실서비스로 배포했고, 점검 결과를 반영해 화면과 문구를 네 차례 다듬었습니다 (UX v1~v4).`
  - 점선 태그 `가입자 약 470명`(25:400) 보이는 상태지만 [확인 필요]. **표시 금지**, `TODO:`.
- Key screens 설명: `모든 화면은 로컬 실행 + 가상 닉네임 데모 데이터로 캡처했습니다.`
  - Main: URL `naejeon | /matches/…/rounds` → `case06-key-main.jpg` / `전체 라운드 — 라운드마다 자동으로 나뉜 팀 구성을 한 화면에서 확인`
  - Grid A1: URL `naejeon | /` → `case06-key-1.jpg` / `홈 — 처리할 일과 신청 가능한 경기를 한눈에`
  - Grid A2: URL `naejeon | /matches/…` → `case06-key-2.jpg` / `경기 상세, 참가 신청 — 마감까지 남은 시간과 참가자 명단`
  - Grid B1: URL `naejeon | /matches/…/manage/notice` → `case06-key-3.jpg` / `공지 자동 생성 — 완성된 팀 공지 문구를 복사해 바로 올리기`
  - Grid B2: URL `naejeon | /admin/approvals` → `case06-key-4.jpg` / `가입 승인 관리 — 새 회원 가입을 승인, 보류, 거절`
- Tech points
  - `01` `마감이 저절로` / `신청 기간이 끝나면 화면뿐 아니라 서버에서도 신청이 잠겨, 늦게 누른 신청이 끼어드는 일이 없습니다.`
  - `02` `권한별로 안전하게` / `전체 관리자, 모임 관리자, 회원이 볼 수 있는 데이터를 데이터베이스 단계에서 나눠, 화면을 우회해도 남의 모임 정보를 바꿀 수 없게 했습니다.`
  - `03` `고칠 때마다 자동 점검` / `코드를 올릴 때마다 타입 검사, 테스트, 빌드, 비밀키 노출 검사가 자동으로 돌아가, 수정하다가 다른 기능을 망가뜨리는 일을 줄였습니다.`
- CTA: `예약, 신청을 카카오톡이나 구글폼으로 받고 계신가요?` / `지금 쓰는 방식을 알려 주시면 마감, 명단 정리까지 자동으로 되는 화면을 만들어 드립니다.`
- Footnote: `근거: 개인 저장소 커밋, 병합 PR 기록(커밋 전부 본인, 2026-11-26 ~ 11-30), 기획서, README, CI 설정, 라이브 주소 응답 확인(2026-12-09) | 캡처는 로컬 실행 + 목업(가상 닉네임)`

### 3.8 케이스 페이지 상단 내비게이션
Figma 케이스 프레임에는 Nav와 Footer가 **없습니다**(프레임이 Cover부터 시작). 제안(추정): Overview Nav를 그대로 재사용하되 앵커는 `/#work` 등 Overview로 이동, 브랜드 클릭 시 Overview로. Cover 위에 `← 작업 사례로` 같은 뒤로가기 링크를 넣고 싶다면 문구는 리드 확인 필요(Figma에 없음).



---

## 4. 반응형 (Figma는 1440, 390 두 폭만 있음)

| 구간 | 폭 | 근거 |
|---|---|---|
| Desktop | 1024px 이상 | Figma 1440 (컨테이너 1200, 좌우 120) |
| Tablet | 768 ~ 1023px | **추정**. Figma에 없음 |
| Mobile | 767px 이하 | Figma 390 (좌우 20) |

- 컨테이너: `max-width: 1200px; margin: 0 auto; padding-inline: clamp(20px, 8vw, 120px)`. 섹션 간격 데스크톱 120, 태블릿 96(추정), 모바일 72.
- 글자 크기: Display/56 은 모바일 34, Display/44 는 모바일 32(Figma 모바일 섹션 제목 값), 태블릿은 그 사이 `clamp()`로 보간(추정).

**Overview**
- Nav: 데스크톱은 앵커 4개 + 상담 버튼. 모바일 Figma는 브랜드와 상담 버튼만 있고 앵커가 없습니다(1.1 참고). 태블릿은 데스크톱과 같게(추정). 햄버거 메뉴는 Figma에 없으므로 만들지 않습니다.
- Hero: 데스크톱 2열(텍스트 544 + BrowserFrame 600). 태블릿은 1열로 쌓고 BrowserFrame을 텍스트 아래 폭 100%(추정). 모바일은 BrowserFrame 대신 MobileFrame 블록(1.1).
- Metrics: 데스크톱, 태블릿 3열 / 모바일 1열.
- Work: 데스크톱 Bento(1.2). 태블릿은 2열 균등 그리드, 데스크톱 순서 유지, 모든 카드 이미지 16:10(추정). 모바일 1열, 모바일 순서(1.2).
- Process: 데스크톱 4열 / 태블릿 2열(추정) / 모바일 1열.
- Services: 데스크톱 3열 / 태블릿 2열 + 마지막 카드 폭 100% 또는 1열(추정) / 모바일 1열.
- Stack, Trust: 데스크톱 열 수 유지, 태블릿 2열(추정), 모바일 1열.
- Contact: 데스크톱 2열(Left, Right) / 태블릿, 모바일 1열(모바일 버튼 위치는 1.8).

**Case 페이지**
- Cover: 데스크톱은 BrowserFrame + 오른쪽 아래 겹친 MobileFrame. 태블릿은 겹침 유지하되 MobileFrame 폭 축소(약 200, 추정). 모바일은 **둘 중 하나만**: MobileFrame 이미지가 있는 케이스(01, 02, 04, 06)는 MobileFrame만, 없는 케이스(03, 05)는 BrowserFrame만(추정, Figma에 케이스 모바일 프레임 없음).
- Overview 표: 데스크톱은 라벨 열(약 160) + 값 열. 모바일은 라벨을 값 위에 쌓습니다.
- PSR 카드: 데스크톱 3열 / 태블릿, 모바일 1열.
- Key screens: Main 폭 100%, Grid 2열(데스크톱, 태블릿) / 모바일 1열.
- Tech points: 3열 / 태블릿, 모바일 1열.
- CTA 블록: 모바일에서 버튼 폭 100%.

## 5. 인터랙션

- Figma에 프로토타입 연결이 **없습니다**(get_interaction_context 결과 0건). hover, focus, active 변형도 없습니다. 아래는 모두 제안입니다.
- 링크 목표(제안): Nav 앵커 `#work` `#process` `#services` `#contact`, Hero CTA `#contact` / `#work`, Work 카드 전체 → 각 케이스 페이지, Bento CTA `#contact`, Contact 버튼 `mailto:6810779s@naver.com`, GitHub `https://github.com/6810779s`(새 탭), Case 06 라이브 링크 `https://naejeon-team-balancer.vercel.app`(새 탭). 케이스 CTA `비슷한 프로젝트 상담하기 →` → Overview `#contact`.
- 상태(제안, 최소): 버튼 hover 시 배경 약간 어둡게(Primary는 accent 10% 어둡게, Secondary는 bg --color-placeholder), 카드 hover 시 그림자 약간 강하게 + `translateY(-2px)`, 모든 링크와 버튼에 `:focus-visible` 2px accent 외곽선. `prefers-reduced-motion`이면 이동 효과 끔.
- 스크롤: 앵커 이동은 `scroll-behavior: smooth`, 고정 Nav가 있다면 `scroll-margin-top`으로 보정. Figma Nav는 고정 여부가 정의되지 않았습니다(제안: 고정하지 않음).

## 6. 숨김 요소와 [확인 필요] 목록 (사이트에 표시 금지)

**Figma에서 이미 숨김(visible=false)**: 구현하지 않습니다.
- Hero Metric [확인 필요] pill: 74:359, 74:361, 74:363, 75:372, 75:374, 75:376
- 가격 정상가 변형과 `Need Check / 가격, 기간`(`[확인 필요] OO만 원부터 | 약 N주`): 74:365~74:376, 75:378~75:389
- Testimonials 섹션: 74:428, 75:421
- 크몽 행: 14:900, 16:493 (`TODO: 크몽 서비스 URL 미정`. 화면에서 숨김)
- Case 01 `Tag/[확인 필요]`: 14:71, 14:145

**Figma에서 보이지만 표시 금지** (콘텐츠 파일에 `TODO:` 주석으로만 남김)
| 위치 | 노드 | 내용 |
|---|---|---|
| Case 01 Overview | 14:101 | `프론트엔드 1인 담당 (서버, 호스팅은 별도)` |
| Case 02 RESULT | 14:425 | `지원서 접수 몇 백 건` |
| Case 03 RESULT | 14:709 | `농부들이 실제로 잘 사용 중` |
| Case 04 RESULT | 25:384 | `여러 방산업체 추가 계약으로 이어졌다고 전해 들음` |
| Case 05 RESULT | 25:390 | `현재 사용 중, 2개 기관에서 활용 중 (추정치, 확인 후 조정)` |
| Case 06 RESULT | 25:400 | `가입자 약 470명` |

**빈 dashed 상자 `Need Check / 공개 동의`** (텍스트는 숨김, 테두리만 보임. 화면 이미지 위 로고 자리를 가리는 용도): Overview 74:434, 74:436, 75:427, 75:429 / Case 02 77:407, 77:409, 77:411, 77:413, 77:415, 77:417, 77:419 / Case 05 77:421, 77:423, 77:425, 77:427, 77:429. **구현 금지.** 가릴 로고는 `public/assets` 이미지에 이미 블러 처리되어 있습니다.

**Figma와 브리프가 다른 곳**
- 로고 텍스트 `장은희 Web Developer` → `EUN STUDIO`
- Contact 이메일 다른 주소(gmail 계정, 공개 금지) → `6810779s@naver.com`
- Footer `© 2026 장은희 | 프론트엔드 중심 풀스택 개발자`: 브랜드 문구로 바꿀지 리드 판단(Figma 원문 유지 권장)
- 브리프가 말한 가격 옆 `2026년 12월 기준` 문구는 Figma Overview에 **없습니다**. 넣지 않습니다.

## 7. 이미지 슬롯과 에셋 파일

모든 이미지는 Figma 노드 `export`(scale 2) 렌더에서 만들었습니다(rawImages 사용 안 함).
- `*-cover-desktop.jpg`, `*-key-*.jpg`: BrowserFrame에서 **툴바를 잘라낸 화면 부분만**. 프레임과 URL은 CSS로 그립니다(2.3).
- `*-cover-mobile.png`: MobileFrame 전체(베젤 포함), 바깥 투명(2.4).
- `case04-key-mobile-pair.jpg`: Mobile Pair 블록 전체(배경 포함). 그대로 `<img>`.
- `browser-dots.svg`: 툴바 점 3개(#E4E4E7).
- Case 02 화면의 회사명, 로고 자리는 Figma 원본 블러가 약해서 export 후 한 번 더 모자이크 처리했습니다.

| 파일 | Figma 노드 | 사용처 | URL 텍스트(프레임에 표시) |
|---|---|---|---|
| case01-cover-desktop.jpg | 14:74 (=Hero 14:29와 같은 화면) | Overview Hero 데스크톱, Case 01 Cover | Hero `biblesforkorea.org` / Case `www.biblesforkorea.org` |
| case01-cover-mobile.png | 14:84 (=Hero 모바일 15:215와 같은 화면) | Overview Hero 모바일, Case 01 Cover | - |
| case01-key-main.jpg | 14:153 | Case 01 Main, Work 비영리 카드 | `www.biblesforkorea.org/blog` |
| case01-key-1.jpg | 14:166 | Case 01 Grid 1 | `www.biblesforkorea.org/books` |
| case01-key-2.jpg | 14:178 | Case 01 Grid 2 | `www.biblesforkorea.org/free-bible` |
| case02-cover-desktop.jpg | 14:346 | Case 02 Cover, Work 기업 카드 | `example.com/main` |
| case02-cover-mobile.png | 14:356 | Case 02 Cover | - |
| case02-key-main.jpg | 14:433 | Case 02 Main | `관리자 v2 \| 연혁 관리` |
| case02-key-1.jpg | 14:446 | Case 02 A1 | `관리자 v2 \| 뉴스 편집` |
| case02-key-2.jpg | 14:458 | Case 02 A2 | `관리자 v2 \| 뉴스 목록` |
| case02-key-3.jpg | 30:406 | Case 02 B1 | `example.com/career/benefit` |
| case02-key-4.jpg | 30:409 | Case 02 B2 | `example.com/en/main` |
| case03-cover-desktop.jpg | 14:630 | Case 03 Cover (B2와 같은 화면) | `coffee-erp \| 로컬 실행 / 더미 데이터` |
| case03-key-main.jpg | 14:717 | Case 03 Main, Work 커피 카드 | `coffee-erp \| /village-heads/register` |
| case03-key-1.jpg | 14:730 | Case 03 Grid 1 | `coffee-erp \| /village-heads/trees-transactions` |
| case03-key-2.jpg | 14:742 | Case 03 Grid 2 | `coffee-erp \| /village-heads/farmers` |
| case04-cover-desktop.jpg | 14:933 | Case 04 Cover, Work 국방 카드 | `defense-expo \| 로컬 실행 / 더미 데이터` |
| case04-cover-mobile.png | 14:943 | Case 04 Cover | - |
| case04-key-main.jpg | 14:1007 | Case 04 Main | `defense-expo \| /resource/소형정찰드론` |
| case04-key-1.jpg | 14:1020 | Case 04 A1 | `defense-expo \| /resource/소형정찰드론` |
| case04-key-2.jpg | 14:1032 | Case 04 A2 | `defense-expo \| /facet/Company` |
| case04-key-3.jpg | 14:1045 | Case 04 B1 | `defense-expo \| /` |
| case04-key-mobile-pair.jpg | 14:1057 | Case 04 B2 | - |
| case05-cover-desktop.jpg | 16:767 | Case 05 Cover, Work 돌봄 카드 | `care-console \| 로컬 실행 / 더미 데이터` |
| case05-key-main.jpg | 16:849 | Case 05 Main | `care-console \| /caregiver-manage` |
| case05-key-1.jpg | 16:862 | Case 05 A1 | `care-console \| /senior-manage` |
| case05-key-2.jpg | 16:874 | Case 05 A2 | `care-console \| /report/emergency-statistic` |
| case05-key-3.jpg | 16:887 | Case 05 B1 | `care-console \| /report/ai-statistic` |
| (HTML) | - | Case 05 B2 Storybook 텍스트 카드 | 이미지 아님(3.6) |
| case06-cover-desktop.jpg | 17:321 | Case 06 Cover, Work 모집 카드 | `naejeon \| 로컬 실행 / 더미 데이터` |
| case06-cover-mobile.png | 17:331 | Case 06 Cover | - |
| case06-key-main.jpg | 17:402 | Case 06 Main | `naejeon \| /matches/…/rounds` |
| case06-key-1.jpg | 17:415 | Case 06 A1 | `naejeon \| /` |
| case06-key-2.jpg | 17:427 | Case 06 A2 | `naejeon \| /matches/…` |
| case06-key-3.jpg | 17:440 | Case 06 B1 | `naejeon \| /matches/…/manage/notice` |
| case06-key-4.jpg | 17:452 | Case 06 B2 | `naejeon \| /admin/approvals` |

(URL 칸의 `\|`는 문자 `|`. 정확한 URL 문구는 각 케이스 절이 우선입니다.)

**alt 텍스트**: 각 Key screen 캡션의 `—` 앞부분 + `화면`(예: `연혁 관리 (v2 관리자) 화면`). Cover는 `{케이스 제목} 메인 화면`. 회사명은 넣지 않습니다.

**이미지 로딩**: Hero 이미지만 `fetchpriority="high"`, 나머지는 `loading="lazy" decoding="async"`, `width`/`height` 속성 지정(레이아웃 흔들림 방지). Vite `base`가 `/outsource-portfolio/`이므로 경로는 `import.meta.env.BASE_URL + 'assets/…'`로 만듭니다.

## 8. 레퍼런스 스크린샷 (`docs/figma-shots/`)

구현 비교용입니다(사이트에 쓰지 않음). Case 02 회사명 블러 자리와 Contact의 gmail 주소는 덧칠했습니다.
- Overview 데스크톱: `overview-desktop-{hero,work,process,services,stack,trust,contact}.png` (14:3, 14:214, 14:499, 14:540, 14:778, 14:843, 14:883). work는 742px로 축소됨.
- Overview 모바일: `overview-mobile-{hero,work,process,services,stack,trust,contact}.png` (15:194, 15:237, 16:293, 16:334, 16:376, 16:441, 16:480). work는 283px로 축소됨.
- 케이스: `case0N-top.png`, `case0N-bottom.png` (14:58, 14:328, 14:614, 14:917, 16:751, 17:305). 1440 프레임을 약 1000px 폭으로 축소해 위아래로 나눔.
- 레퍼런스 샷에는 dashed `Need Check` 상자와 [확인 필요] 태그가 보이지만 구현하지 않습니다(6절).
