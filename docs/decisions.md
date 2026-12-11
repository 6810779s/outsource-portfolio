# 기술 결정 기록 (Engineer A)

## 스택
- **Vite 6 + React 19 + TypeScript 5.9**, 린트는 **ESLint 9**(typescript-eslint, react-hooks, react-refresh).
  - 처음에는 최신 create-vite 템플릿(Vite 8, TypeScript 7, oxlint, react-router 8)을 썼지만, 로컬 Node가 **20.12.1**이라 Vite 8(rolldown)과 oxlint의 네이티브 바인딩이 설치되지 않았고 react-router 8은 Node 22.22+를 요구했습니다. 그래서 Node 20.0+에서 도는 버전으로 맞췄습니다. typescript-eslint가 TS 6.1 미만만 지원해서 TS는 5.9입니다.
  - `package.json`의 `engines.node`는 `>=20.0.0`. CI(GitHub Actions)는 Node 20 또는 22 어느 쪽이든 됩니다.

## 스타일링: CSS Modules + CSS 변수
- Figma 구조가 "토큰 + 고정 수치 카드 몇 종류"라서 `docs/tokens.css`를 그대로 `src/styles/tokens.css`로 옮기고, 컴포넌트마다 `*.module.css`에서 변수만 참조합니다. 토큰 이름이 Figma 스타일 이름과 1:1이라 스펙과 대조하기 쉽습니다.
- Tailwind를 쓰지 않은 이유: 대부분의 값이 Figma 고정 px(671 행 높이, 592 카드 등)라 임의 값 클래스가 많아지고, 토큰을 Tailwind 테마로 다시 옮기는 이중 관리가 생깁니다. 런타임 비용 0, 추가 의존성 없음.
- 텍스트 스타일은 전역 유틸 클래스(`src/styles/typography.css`, `t-heading-20` 등). 반응형인 것은 `t-display-hero`(56/44/34), `t-display-section`(44/38/32), `t-body-lead`(18/16)이고 값은 `base.css`의 `:root` 별칭이 미디어쿼리로 바뀝니다.
- 브레이크포인트: mobile `< 768`, tablet `768-1023`(추정), desktop `>= 1024`. 헤더 앵커 메뉴만 `>= 900`에서 보입니다(아래).

## 라우터: BrowserRouter + 404.html 폴백
- `react-router` 7, `<BrowserRouter basename="/outsource-portfolio">`. 라우트: `/`(Overview), `/work/:slug`(케이스 상세), 그 외 NotFound. 개발 모드에서만 `/dev/components`(컴포넌트 확인 페이지).
- HashRouter를 쓰지 않은 이유: Overview는 `#work`, `#contact` 같은 **섹션 앵커**가 핵심 내비게이션입니다. HashRouter는 URL 해시를 라우팅에 쓰므로 앵커와 충돌하고(`/#/work/x#contact` 같은 형태), 공유 URL도 지저분해집니다.
- GitHub Pages 딥링크는 `public/404.html`(spa-github-pages 방식, 첫 경로 조각 `outsource-portfolio` 유지)이 `/?/work/x`로 보내고, `index.html`의 인라인 스크립트가 원래 경로로 되돌립니다. 케이스 URL은 빌드 후 `scripts/prerender-meta.mjs`가 `dist/work/<slug>/index.html`을 만들어 200으로 응답합니다(Engineer B, 아래 참고). 404.html 폴백은 그 밖의 경로에만 쓰입니다.
- 앵커는 어느 페이지에서나 `/#id`로 링크합니다. `ScrollToTop`이 해시가 있으면 해당 요소로, 없으면 맨 위로 스크롤합니다.

## 에셋 경로
- `public/assets/` 이미지는 `asset('file.jpg')`(`src/lib/asset.ts`, `import.meta.env.BASE_URL` 기반)로 URL을 만듭니다. `<Img>`/`BrowserFrame`/`MobileFrame`에 파일 이름만 넘기면 됩니다.
- Vite 빌드 산출물은 `dist/static/`(`build.assetsDir`)에 두어 손으로 넣은 `dist/assets/` 이미지와 섞이지 않게 했습니다.

## 폰트
- 셀프 호스팅(@fontsource), `font-display: swap`. Noto Sans KR 400/500/700(한글 unicode-range 조각 + latin만), Inter 700 latin만.
- `scripts/build-fonts.mjs`가 fontsource CSS에서 cyrillic, vietnamese, latin-ext와 woff(구형) 항목을 빼고 `src/styles/fonts.css`를 만듭니다. 패키지를 업데이트하면 `node scripts/build-fonts.mjs`로 다시 생성.
- `fonts.css`는 `main.tsx`에서 **동적 import**해 별도 CSS 청크로 나갑니다(364개 @font-face라 약 75KB gzip). 렌더를 막지 않고, 실제 쓰인 글자 조각의 woff2만 브라우저가 받습니다.

## 헤더
- 고정(sticky)하지 않음(Figma 미정의, 스펙 제안).
- 앵커 4개는 900px 이상에서만 보입니다. 768-899px에서는 브랜드 + 앵커 + 버튼이 한 줄에 들어가지 않아 모바일 헤더(앵커 없음)를 씁니다. 햄버거 메뉴는 Figma에 없어 만들지 않았습니다.
- 브랜드는 `EUN STUDIO` + `Web Developer`(브리프). 모바일은 2줄, CTA 라벨 `문의`.

## 푸터
- `© 2026 EUN STUDIO | 프론트엔드 중심 풀스택 개발자`. 리드 결정으로 이름만 브랜드로 바꾸고 뒤 문구는 Figma 그대로 두었습니다.

## Figma에 없어서 추가한 것
- 건너뛰기 링크 `본문으로 건너뛰기`, 404 페이지 문구 `페이지를 찾을 수 없습니다` / `처음으로`.
- hover, focus 상태(스펙 5절 제안값): Primary hover #1D4ED8, 카드 hover translateY(-2px), focus-visible 2px accent 외곽선. `prefers-reduced-motion`이면 이동 효과와 smooth scroll을 끕니다.

## 접근성 대비 (Engineer B가 처리, 아래 "대비 보정" 참고)
- Tag Default와 Contact `응답 시간` 값이 Figma 색으로는 4.5:1에 못 미쳐 글자색만 바꿨습니다.

# 섹션 구현 결정 (Engineer B)

## 케이스 상세: 템플릿 하나로 통일
- 케이스 6개를 `src/pages/CasePage.tsx` 하나로 그립니다(`/work/<slug>/`, 없는 slug는 NotFoundPage).
- Figma에서 Case 04~06만 다른 스타일 네 가지(Overview 표 구분선이 행 아래, RESULT 카드 accent 테두리, Tech points 위 선 1px `--color-border`, CTA 부제 #A1A1AA)는 **Case 01~03 스타일로 통일**했습니다(표 구분선은 행 사이, RESULT 테두리 기본 border, Tech points 위 선 2px `--color-text`, CTA 부제 white 70%). 스펙 3.5가 편집 흔적으로 판단해 통일을 권장한 부분입니다. Figma와의 차이로 기록합니다.
- 케이스 페이지 상단에는 Overview와 같은 헤더(브랜드, 앵커 `/#work` 등, `상담 요청하기` 버튼)가 `Layout`에서 그대로 나옵니다(conversion.md 권장). 새 문구는 없습니다. `← 작업 사례로` 같은 뒤로가기 링크는 넣지 않았습니다.
- 케이스 페이지 아래에도 같은 푸터를 둡니다(Figma 케이스 프레임에는 푸터 없음).
- Cover 위 여백은 Overview Hero와 같은 80(모바일 48)입니다. Figma 케이스 프레임은 헤더 없이 padding 120에서 시작합니다.
- 모바일(<768) Cover는 폰 이미지가 있는 케이스(01, 02, 04, 06)는 폰만, 없는 케이스(03, 05)는 브라우저 프레임만 보입니다(스펙 4절 추정).
- Case 04 Grid B2(휴대폰 2대 묶음 이미지)는 옆 BrowserFrame 높이에 맞춰 `object-fit: contain`으로 넣고 배경을 `--color-placeholder`로 채웠습니다.

## Overview
- 데스크톱 Bento는 4트랙 그리드(464 | 112 | 112 | 464, gap 16)로 Figma의 720/464, 464/720, 592/592 행을 그대로 만듭니다. 1, 2행의 M 카드는 이미지가 행 높이를 채우고 Figma처럼 왼쪽 위 기준으로 잘립니다. 태블릿은 2열, 모바일은 1열이고 모바일 카드 순서는 CSS `order`(content `mobileOrder`)로 바꿉니다.
- Contact 제목은 모바일에서도 2줄 강제 줄바꿈을 유지합니다(Figma 390 스크린샷 기준. 스펙 1.8의 "모바일은 공백으로 잇기"와 다름).
- Trust 지표 1의 근거 `기업 홈페이지 v1, v2`는 Case 02 페이지로 가는 같은 탭 링크입니다(conversion.md 권장 10).
- 태블릿(768~1023): Hero 1열(브라우저 프레임 폭 100%), Process, Services, Stack, Trust 2열, Contact 1열(버튼 맨 아래). 모두 추정입니다.

## 이미지 성능 (WebP)
- `npm run images`(`scripts/build-webp.mjs`, sharp)가 `public/assets`의 JPG/PNG 옆에 `name.webp`(원본 크기)와 `name-800.webp`, `name-1600.webp`(원본이 그보다 넓을 때)를 만듭니다. 결과 파일은 커밋합니다(배포 때 sharp를 돌리지 않음). 이미지를 바꾸면 다시 실행하세요.
- `<Img>`는 `<picture>`(`display: contents`) + WebP `srcset`/`sizes`를 내고, 원본 JPG/PNG는 fallback으로 남깁니다. 모든 이미지에 width/height, Hero와 케이스 Cover만 eager + `fetchpriority="high"`, 나머지는 lazy.
- 원본 크기 합계 4,521KB → WebP 1,359KB(-70%). 폰 PNG는 502KB → 29KB, 701KB → 45KB 등. Overview 첫 화면 이미지 전송량은 모바일(375, DPR 3) 약 270KB, 데스크톱(1440, DPR 1) 약 150KB. LCP 요소는 모바일 `case01-cover-mobile.webp`, 데스크톱 `case01-cover-desktop-800.webp`, CLS 0.00(Playwright 측정).
- 모바일에서 숨는 Hero/Cover 브라우저 프레임은 eager라서 내려받긴 하므로, `sizes`에 `(max-width: 767px) 1px`를 넣어 가장 작은 800w만 받게 했습니다.

## 빌드 시 정적 HTML(프리렌더)과 폰트 지연 로딩
- `npm run build` = `tsc -b` → `vite build` → `vite build --ssr src/entry-server.tsx`(dist-ssr, 임시) → `scripts/prerender-meta.mjs`. 마지막 스크립트가 `/`와 케이스 6개를 `react-dom/server`로 렌더해 `dist/index.html`, `dist/work/<slug>/index.html`의 `#root` 안에 넣고, 케이스 파일은 title, description, canonical, OG, Twitter 태그를 케이스 값으로 바꿉니다. 브라우저는 `hydrateRoot`로 이어받습니다(`main.tsx`).
- `#root`의 `data-path`가 현재 경로와 다르면(404.html 폴백으로 다른 경로에 온 경우) 마크업을 지우고 새로 렌더합니다. 그래서 hydration 불일치 경고가 나지 않습니다.
- 웹폰트 CSS(@font-face 364개)는 `load` 이벤트 1초 뒤에 불러옵니다. 처음에는 대체 글꼴(맑은 고딕, Apple SD Gothic Neo)로 보이고 곧 Noto Sans KR로 바뀝니다. 폰트 교체로 생기는 CLS는 Playwright 측정 0.01 안팎입니다. 폰트를 먼저 받으면 Lighthouse 모바일 FCP가 4.8초로 잡혀 성능 점수가 68이었습니다.
- Lighthouse 12 모바일(로컬 `vite preview`): `/` 성능 98, 접근성 100, 권장사항 100, SEO 100(FCP 1.5s, LCP 2.2s, CLS 0, TBT 40~50ms). `/work/kodex-online-expo/` 99, `/work/coffee-farm-erp/` 99, 나머지 카테고리 모두 100.
- 케이스 Cover의 폰 이미지는 모바일 LCP라서 eager + `fetchpriority="high"`입니다.

## 대비 보정 (Figma와 다름)
WCAG AA 4.5:1을 겨우 넘기는 만큼만, 색상(hue)은 그대로 두고 밝기만 바꿨습니다. 다른 색은 바꾸지 않았습니다.

| 위치 | 배경 | Figma 글자색 | 대비 | 사이트 글자색 | 대비 |
|---|---|---|---|---|---|
| Tag Default (`Tag.module.css`) | #F4F4F5 | #71717A | 4.40:1 | **#6F6F78** | 4.53:1 |
| Contact `응답 시간` 값 (`OverviewPage.module.css`) | #18181B | #71717A | 3.67:1 | **#808089** | 4.53:1 |

`--color-text-muted`(#71717A) 토큰 자체는 그대로입니다(흰 배경 4.83:1, 페이지 배경 4.63:1로 통과).

## Trust 섹션 제거 (2026-12-11, 사용자 요청)
- Figma Trust(`확인할 수 있는 기록`, 14:843 / 16:441)는 내용이 약해 보인다는 사용자 의견으로 뺐습니다. 지표 3개(1인 전담, 운영 중, 다국어)는 Hero 지표와 작업 카드에 이미 있는 내용이라 버렸습니다.
- 카드 중 회사 경험 2건(VOC 시스템, 온라인 검사 이어하기)과 비공개 프로젝트 2건 안내를 Work 섹션 벤토 아래 `그 밖의 경험` 목록으로 옮겼습니다(기존 `privateNote` 한 줄을 대체). 기업 홈페이지 카드는 Case 02와 겹쳐 뺐습니다.
- 같은 날 사용자 요청으로 `그 밖의 경험` 목록도 뺐습니다. 회사 경험 2건과 비공개 프로젝트 안내는 사이트에 나오지 않습니다.

## 반응형 UI/UX 디자인 개선 (2026-12-11, 사용자 요청)
Figma에 없는 변경입니다. 모바일에서 너무 길고 밋밋하다는 의견에 따라 바꿨습니다.
- 헤더: sticky + 반투명 블러, 스크롤하면 아래 테두리. 모바일은 브랜드 한 줄(`Web Developer` 숨김)과 작은 `문의` 버튼.
- 모바일 하단 상담 바(`MobileCta`): 첫 화면 이후 나타나고, 문의 카드나 케이스 CTA 블록(`data-cta-zone`)이 보이면 숨김.
- Hero: 특가 링크를 칩(초록 점 + 남은 자리)으로, 지표 3개를 카드 하나의 3칸으로(모바일은 숫자와 라벨만). 모바일 폰 목업은 300px 패널 안에서 아래를 페이드로 자름. 데스크톱 스크린샷 뒤에 옅은 파란 글로(1024 이상).
- Work 카드: 모바일 크기 통일(S), 메타를 한 줄 텍스트로, `자세히 보기 →` 표시, hover 시 이미지 살짝 확대.
- Process: 번호를 원형 배지로. 모바일은 카드 대신 세로 타임라인, 산출물은 한 줄 박스.
- Services: 가격을 회색 박스 안 18px로 강조하고 subgrid로 같은 줄 카드의 가격 위치를 맞춤. 기간 앞 `|`는 구분선 스타일로. 모바일은 번호와 제목을 한 줄로, 여백 축소. 디자인 안내는 아이콘이 있는 파란 콜아웃.
- 케이스 페이지 모바일 커버 폰도 Hero와 같은 잘린 패널.
- 결과: 모바일 Overview 높이 10,520px → 9,298px.

## 히어로 지표 "외주 프로젝트 4건" 제거 (2026-12-11)
- 사용자 요청: 실제 건수와 맞지 않아 삭제. 히어로 지표는 경력 3년+, 오픈 후 직접 개선 2년+ 두 개만 남김.
- 지표 카드는 개수에 맞춰 열이 자동으로 나뉘도록 `grid-auto-flow: column`으로 변경.

## 대표 작업 역할을 풀스택으로 통일 (2026-12-11)
- 사용자 확인: BFK, 커피 농가 ERP, 온라인 국방 전시회, 돌봄 콘솔 모두 풀스택으로 참여. 카드 메타, 태그, 팀 구성, 역할 문구를 풀스택으로 바꾸고 "서버는 다른 사람 담당", "본인 서버 커밋 0" 같은 문구는 삭제.
- 동료와 나눈 부분(커피 ERP 동료 담당 화면, 돌봄 서버 동료 담당 기반)은 협업 사실이라 그대로 둠.
- 대표 작업 소개 문구에 "이 밖에도 공개하기 어려운 회사, 고객사 프로젝트를 포함해 더 많은 작업" 추가(건수는 적지 않음).

## 가격 카드 관련 사례에서 "비영리 단체" 제거, 진행 과정 데스크톱 정렬 (2026-12-11)
- 사용자 요청으로 서비스 가격 카드의 "관련 사례"에서 비영리 단체 언급을 뺌. 남는 사례가 없는 카드(랜딩 페이지, 유지보수)는 관련 사례 줄을 숨김.
- 진행 과정(1200px 이상): 카드 5개를 subgrid로 묶어 번호, 제목, 설명, 산출물 위치를 맞추고 산출물은 칩으로 표시. 1200px 미만은 모바일과 같은 세로 타임라인.

## 부가세 표기 제거, 오픈 특가 종료일 (2026-12-11)
- 사용자는 사업자가 아니라 부가세를 받지 않음. "모든 가격은 부가세(VAT) 별도" 문구 삭제, 표시 가격이 최종 가격.
- 크몽 가이드상 할인에는 적용 기간이 필요해 종료일을 2027-03-31로 정함(사용자 결정). 사이트에도 "2027년 3월 31일까지, 선착순 5건이 차면 더 일찍 종료" 표기.
- 크몽과 사이트가 같은 5자리를 공유. 2027-03-31이 지나면 `services.promo.remaining`을 0으로.

## 크몽 시세 반영 가격 조정 (2026-12-11, 사용자 결정)
- 크몽 "홈페이지 제작" 시작가 중간값 약 30만 원(조사 2026-12-11). 리뷰 0건 신규라 오픈 특가를 시세 중간으로 낮춤.
- 반응형 홈페이지 특가 50만 → 35만, 관리자 페이지 특가 70만 → 35만(크몽 DELUXE 홈페이지+관리자 69만에 맞춤). 정가는 그대로.
- 유지보수: 월 정액(정가 월 20만, 특가 월 10만) → 건당(정가 3만, 특가 2만 원부터). 크몽 유지보수는 건당 판매가 일반적.
- 랜딩 페이지, 다국어, 반응형 개선 가격은 그대로.

## 정가 인하, 선착순 10건 + 리뷰 조건 (2026-12-11, 사용자 결정)
- 정가가 시세(크몽 홈페이지 중간값 약 30만)보다 너무 높아 할인율이 56~62%로 과장돼 보임. 정가를 낮춰 할인율 약 30%로: 반응형 홈페이지 정가 80만 → 50만, 관리자 페이지 정가 100만 → 50만. 크몽 패키지 정가 50만/99만/129만, 특가 35만/69만/89만.
- 오픈 특가: 선착순 10건, 작업 후 리뷰(후기) 작성 조건, 2027-03-31 종료. 크몽 가이드(리뷰 이벤트 FAQ, posts/699)상 리뷰 대가 할인은 허용되나 리뷰 첫머리에 경제적 이해관계 표시 필요, 높은 별점 요청 금지.

## 학력 표기 추가 (2026-12-11, 사용자 확인)
- 사용자 확인: 베이징대학교(北京大学) 졸업. 히어로 지표 첫 칸에 "베이징대 / 졸업" 텍스트 지표 추가, JSON-LD에 alumniOf 추가.
- 크몽 서비스 설명 "전문가 소개"에도 같은 내용. 크몽은 학력 증빙(졸업증명서)을 전문가 프로필에 올려야 함.

## 랜딩 카드를 크몽 2번 서비스와 맞춤 (2026-12-11)
- 랜딩 카드 설명: 구역 6개 이내, 신청 폼 추가 가능. 관련 사례: 모집, 신청 서비스(사례 06).
- 서비스 하단 안내: 신청 접수는 크몽 랜딩 DELUXE로 정가가 생겨 "상담 후 견적" 목록에서 빼고, 크몽에서 하지 않는 예약, 결제, 회원 기능을 넣음.
