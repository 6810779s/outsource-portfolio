# 최종 보고서: 외주 포트폴리오 사이트 (2026-12-11)

## 1. URL
- 배포: https://6810779s.github.io/outsource-portfolio/
- 레포: https://github.com/6810779s/outsource-portfolio (public, 이름 그대로 사용)
- 페이지: Overview `/`와 케이스 상세 6개 `/work/<slug>/` (bfk-homepage-cms, company-homepage-recruit, coffee-farm-erp, kodex-online-expo, care-admin-console, team-balancer)

## 2. 팀별 수행 내용
| 팀 | 수행 내용 |
|---|---|
| Design Analyst | Figma 02 Overview(1440, 390)와 03 Case Studies 6개 프레임을 분석해 `docs/design-spec.md`, `docs/tokens.css`를 만들었습니다. 이미지는 가림 처리가 반영된 렌더 결과로만 받아 `public/assets/`에, 섹션별 레퍼런스는 `docs/figma-shots/`(26장)에 저장했습니다. |
| Engineer A (기반) | Vite, React, TypeScript 프로젝트와 `base: '/outsource-portfolio/'`를 세팅하고 토큰, 타이포, 셀프 호스팅 폰트를 적용했습니다. 헤더, 푸터, 건너뛰기 링크, 404 폴백을 만들고 공통 컴포넌트(Button, Tag, BrowserFrame, MobileFrame, Img 등)를 구현했습니다. 결정 근거는 `docs/decisions.md`, 컴포넌트 사용법은 `docs/component-api.md`에 있습니다. |
| Engineer B (섹션) | Overview 7개 섹션(Hero, Work 벤토, Process, Services, Stack, Trust, Contact)과 케이스 상세 템플릿을 375, 768, 1440에 맞춰 구현했습니다. WebP 변환(이미지 -70%), 빌드 시 프리렌더, 폰트 지연 로딩으로 성능을 확보했습니다. |
| Content & Conversion | Figma와 고객용 PDF, fix-log를 기준으로 `src/content/`에 문구를 채웠습니다. CTA 동선(`docs/conversion.md`)과 SEO(title, description, OG 이미지, favicon, sitemap, robots, 케이스별 메타, `docs/seo.md`)를 점검했습니다. 근거가 없는 값은 `TODO:`로 남기고 `docs/todo.md`에 모았습니다. |
| QA & DevOps | 레포를 만들고 `actions/deploy-pages` 워크플로를 붙였습니다. push 전에 금지 단어와 비밀값을 전체 이력에서 점검했고, 실제 URL에서 라우트, 콘솔, 앵커, 반응형, Lighthouse를 확인했습니다(`docs/qa-report.md`). 수정 루프는 1회(앵커 URL 끝 슬래시)였습니다. |
| 리드 | 공통 브리프(공개 규칙, 금지 단어, 연락처 범위)를 정하고 각 단계 산출물을 넘겼습니다. 최종 점검(배포 성공, 7개 라우트와 SEO 파일 200, 금지 단어 0건, 가운뎃점 0건, 라이브 화면 확인)을 마친 뒤 이 보고서를 작성했습니다. |

## 3. 기술 스택과 선택 이유
- **Vite 6, React 19, TypeScript 5.9**: 지시서의 기본 스택입니다. 로컬 Node가 20.12라서 Node 22 이상이 필요한 Vite 8, react-router 8 대신 Node 20에서 도는 버전으로 맞췄습니다.
- **CSS Modules와 CSS 변수**: Figma가 토큰과 고정 px 카드 몇 종류로 이루어져 있어서, 토큰을 Figma 스타일 이름 그대로 변수로 두면 대조하기 쉽습니다. Tailwind를 쓰면 임의 값 클래스가 많아지고 토큰을 이중으로 관리해야 해서 쓰지 않았습니다.
- **react-router 7 (BrowserRouter)와 404.html 폴백**: `#work`, `#contact` 같은 섹션 앵커가 주 내비게이션이라 HashRouter를 쓰면 해시와 충돌합니다.
- **빌드 시 프리렌더(react-dom/server)**: 정적 HTML과 케이스별 OG 메타를 만들기 위해서입니다. GitHub Pages에서 케이스 URL이 404 대신 200으로 응답하고 SEO와 공유 미리보기가 맞게 나옵니다.
- **GitHub Actions와 actions/deploy-pages**: main에 push하면 자동으로 빌드하고 배포합니다.

## 4. Figma 대비 구현 차이와 이유
| 차이 | 이유 |
|---|---|
| 헤더와 푸터 브랜드가 `장은희` 대신 `EUN STUDIO` | 사용자가 정한 브랜드명 |
| Contact 이메일이 `eunstudio.help@gmail.com` | 사용자가 정한 문의 전용 주소 |
| `[확인 필요]` 태그와 `Need Check` 박스를 표시하지 않음 | 고객용 PDF와 같은 공개 규칙. 해당 값은 TODO로 남김 |
| 크몽 링크 행 숨김 | 서비스 URL 미정 |
| 후기 섹션 없음 | Figma에서도 숨김(후기 없음) |
| 케이스 04~06의 표 구분선, RESULT 테두리 같은 세부 스타일을 01~03에 맞춤 | 편집 흔적으로 판단해 한 템플릿으로 통일 |
| 케이스 페이지에도 헤더와 푸터 표시 | 상담 버튼에 계속 접근할 수 있게(전환 동선). Figma 케이스 프레임에는 없음 |
| Tag Default 글자 #71717A → #6F6F78, Contact `응답 시간` 값 #71717A → #808089 | 명도 대비 4.5:1(WCAG AA) 확보. 색상은 유지 |
| 태블릿(768~1023) 레이아웃과 hover, focus 상태 | Figma에 정의가 없어 스펙의 추정값으로 구현 |
| 헤더 앵커 메뉴는 900px 이상에서만 표시, 햄버거 메뉴 없음 | 768~899에서는 한 줄에 들어가지 않고, Figma에 햄버거 메뉴가 없음 |
| Process 산출물 박스 위아래 배치, Services 설명 줄바꿈, 2행 가격 행 정렬 | 사소한 차이라 그대로 둠 |
| 한글이 Figma보다 약간 두껍게 보임 | 폰트를 load 이후에 불러오고, Windows 렌더링이 달라서 생기는 차이 |

## 5. QA 결과
**Lighthouse 12 (라이브 사이트)**
| URL | 모드 | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|---|
| `/` | mobile | 99 | 100 | 100 | 100 |
| `/` | desktop | 100 | 100 | 100 | 100 |
| `/work/bfk-homepage-cms/` | mobile | 100 | 100 | 100 | 100 |
| `/work/kodex-online-expo/` | mobile | 100 | 100 | 100 | 100 |

- 라우트: 7개 페이지 모두 200, 콘솔 에러 없음, 4xx 에셋 요청 없음. 없는 경로는 404 안내 페이지로 연결됩니다.
- 반응형: 375, 768, 1440 전체 페이지 캡처(`docs/qa-shots/live/`)를 Figma 레퍼런스와 비교했습니다. 레이아웃이 깨진 곳이 없고 가로 넘침도 없습니다.
- 공개 안전: 모든 커밋에서 금지 단어 0건, 비밀값 0건이고 `.env`, `.pem` 파일은 추적되지 않습니다.
- 남은 이슈: Case 04 모바일 CLS 0.017(점수는 100), 위 4절의 사소한 차이.

## 6. 직접 채워야 할 TODO (상세: `docs/todo.md`)
값을 확정하면 해당 필드를 채우고 `// TODO:` 주석을 지우면 됩니다. 채우기 전까지는 화면에 나오지 않습니다.

| # | 파일 | 항목 |
|---|---|---|
| 1 | `src/content/site.ts` | `contact.kmongUrl`: 크몽 서비스 URL (Contact 카드에 크몽 행이 생김) |
| 2 | `src/content/cases.ts` | Case 01 팀 구성: 서버와 호스팅을 누가 맡았는지 |
| 3 | `src/content/cases.ts` | Case 01 RESULT: 방문자, 다운로드 수, 정식 오픈일 |
| 4 | `src/content/cases.ts` | Case 02 RESULT: 실제 지원서 접수 건수 |
| 5 | `src/content/cases.ts` | Case 03 RESULT: 실사용 확인(사용자 수, 도입 시점) |
| 6 | `src/content/cases.ts` | Case 04 RESULT: 방산업체 추가 계약 여부(고객 확인, 지금은 전해 들은 내용) |
| 7 | `src/content/cases.ts` | Case 05 RESULT: 운영 상태와 사용 기관 수 |
| 8 | `src/content/cases.ts` | Case 06 RESULT: 현재 가입자 수 |

화면에 나와 있지만 한번 확인하면 좋은 값(Figma 문구 그대로):
- `src/content/overview.ts`: 무상 수정 기간 `1개월`, 응답 시간 `09:00 ~ 20:00`, Trust 카드의 `10명 이상 개발팀`
- `src/content/overview.ts`: Work 카드 Case 02 기간 `2025.07–2026.04`가 케이스 페이지(`~2026.07`)와 다름. Figma도 다르게 되어 있어 둘 다 그대로 둠
- 오픈 특가는 선착순 5건까지입니다. 다 차면 `overview.ts`에서 특가 표시를 정상가로 바꿔야 합니다.

## 7. 다음 개선 제안
1. **문의 폼 추가**: 지금은 메일 링크뿐입니다. Formspree 같은 정적 폼으로 예산, 일정, 사이트 종류를 받으면 첫 상담 문의가 쉬워지고 문의 정보도 정리되어 들어옵니다.
2. **방문 분석 연결**: GA4나 Cloudflare Web Analytics로 `상담 요청하기` 클릭률과 케이스별 조회수를 보고, 어떤 사례가 문의로 이어지는지 확인합니다.
3. **커스텀 도메인 연결**: `eunstudio.dev` 같은 도메인을 GitHub Pages에 연결하면 신뢰도가 오르고 외주 플랫폼 프로필에도 쓰기 좋습니다. 연결할 때 `base` 설정과 sitemap, canonical URL도 함께 바꿔야 합니다.
