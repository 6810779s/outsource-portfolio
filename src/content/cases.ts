/**
 * Case study content. Text is verbatim from Figma 03 Case Studies
 * (frames 14:58, 14:328, 14:614, 14:917, 16:751, 17:305) as transcribed in docs/design-spec.md 3.
 *
 * Figma tags marked [확인 필요] are never shown. Each one is kept below as a
 * `// TODO:` next to a `null` field so it can be added once confirmed.
 */
import type { CaseSlug, CaseStudy, CtaButton, ImageAsset } from './types';

/* ------------------------------------------------------------------ */
/* Image assets (public/assets). Sizes are the real file pixels.        */
/* ------------------------------------------------------------------ */

const img = (src: string, width: number, height: number, alt: string): ImageAsset => ({
  src,
  width,
  height,
  alt,
});

export const images = {
  case01CoverDesktop: img('case01-cover-desktop.jpg', 2159, 1342, 'Bibles for Korea 홈페이지, 블로그 메인 화면'),
  case01CoverMobile: img('case01-cover-mobile.png', 559, 1173, 'Bibles for Korea 홈페이지, 블로그 휴대폰 메인 화면'),
  case01KeyMain: img('case01-key-main.jpg', 2396, 1495, '블로그 목록 화면'),
  case01Key1: img('case01-key-1.jpg', 1156, 718, '소책자 화면'),
  case01Key2: img('case01-key-2.jpg', 1156, 718, '성경 소개 화면'),

  case02CoverDesktop: img('case02-cover-desktop.jpg', 2159, 1342, '기업 홈페이지 | 채용 지원 시스템 메인 화면'),
  case02CoverMobile: img('case02-cover-mobile.png', 559, 1173, '기업 홈페이지 | 채용 지원 시스템 휴대폰 화면'),
  case02KeyMain: img('case02-key-main.jpg', 2396, 1495, '연혁 관리 (v2 관리자) 화면'),
  case02Key1: img('case02-key-1.jpg', 1156, 718, '뉴스 작성 화면'),
  case02Key2: img('case02-key-2.jpg', 1156, 718, '뉴스 관리 화면'),
  case02Key3: img('case02-key-3.jpg', 1156, 718, '채용 안내 화면'),
  case02Key4: img('case02-key-4.jpg', 1156, 718, '영문 메인 화면'),

  case03CoverDesktop: img('case03-cover-desktop.jpg', 2396, 1475, '커피 농가 관리 ERP 메인 화면'),
  case03KeyMain: img('case03-key-main.jpg', 2396, 1495, '면장 등록 화면'),
  case03Key1: img('case03-key-1.jpg', 1156, 718, '나무 수령 목록 화면'),
  case03Key2: img('case03-key-2.jpg', 1156, 718, '농부 목록 화면'),

  case04CoverDesktop: img('case04-cover-desktop.jpg', 2161, 1344, '온라인 국방 전시회 메인 화면'),
  case04CoverMobile: img('case04-cover-mobile.png', 559, 1173, '온라인 국방 전시회 휴대폰 화면'),
  case04KeyMain: img('case04-key-main.jpg', 2401, 1495, '자료 상세 화면'),
  case04Key1: img('case04-key-1.jpg', 1161, 720, '상세 하단 탭 화면'),
  case04Key2: img('case04-key-2.jpg', 1161, 720, '영문 화면'),
  case04Key3: img('case04-key-3.jpg', 1161, 720, '메인 홈 화면'),
  case04KeyMobilePair: img('case04-key-mobile-pair.jpg', 1160, 826, '휴대폰 화면 (홈과 조건 검색)'),

  case05CoverDesktop: img('case05-cover-desktop.jpg', 2401, 1495, '돌봄 기관 관리자 콘솔 + AI 돌봄 리포트 메인 화면'),
  case05KeyMain: img('case05-key-main.jpg', 2401, 1495, '보호사 근태 관리 화면'),
  case05Key1: img('case05-key-1.jpg', 1161, 720, '어르신 등록, 목록 화면'),
  case05Key2: img('case05-key-2.jpg', 1161, 720, '긴급 호출 통계 화면'),
  case05Key3: img('case05-key-3.jpg', 1161, 720, 'AI 돌봄 리포트 화면'),

  case06CoverDesktop: img('case06-cover-desktop.jpg', 2002, 1243, '내전 팀 밸런서 메인 화면'),
  case06CoverMobile: img('case06-cover-mobile.png', 559, 1173, '내전 팀 밸런서 휴대폰 화면'),
  case06KeyMain: img('case06-key-main.jpg', 2401, 1495, '전체 라운드 화면'),
  case06Key1: img('case06-key-1.jpg', 1161, 720, '홈 화면'),
  case06Key2: img('case06-key-2.jpg', 1161, 720, '경기 상세, 참가 신청 화면'),
  case06Key3: img('case06-key-3.jpg', 1161, 720, '공지 자동 생성 화면'),
  case06Key4: img('case06-key-4.jpg', 1161, 720, '가입 승인 관리 화면'),
} as const;

/* ------------------------------------------------------------------ */
/* Shared pieces                                                        */
/* ------------------------------------------------------------------ */

/** Same button on every case (Figma). Goes to the Overview contact section. */
const caseCtaButton: CtaButton = {
  label: '비슷한 프로젝트 상담하기',
  target: { type: 'section', id: 'contact' },
  variant: 'primary',
  arrow: true,
};

const techHeader = { eyebrow: 'Tech points', title: '이렇게 만들었습니다' };

const keyHeader = (description: string) => ({ eyebrow: 'Key screens', title: '주요 화면', description });

const seoTitle = (title: string) => `${title} | EUN STUDIO`;

/* ------------------------------------------------------------------ */
/* Cases                                                                */
/* ------------------------------------------------------------------ */

const case01: CaseStudy = {
  slug: 'bfk-homepage-cms',
  number: '01',
  shortName: '비영리 단체 홈페이지, CMS',
  eyebrow: 'CASE 01 | 비영리 단체',
  title: 'Bibles for Korea 홈페이지, 블로그',
  summary:
    '운영진이 개발자 없이 직접 글과 자료를 올리는 비영리 단체 홈페이지를 혼자 만들고, 오픈 후 2025년까지 개선을 이어갔습니다.',
  summaryMaxWidth: 860,
  // Figma 14:71 (4th tag) is a hidden [확인 필요] tag. Not rendered.
  tags: ['홈페이지', '블로그 + 관리자 CMS', '1인 개발'],
  cover: {
    desktop: { image: images.case01CoverDesktop, url: 'www.biblesforkorea.org', frameWidth: 1080 },
    mobile: { image: images.case01CoverMobile },
  },
  overview: [
    { kind: 'text', label: '고객 유형', lines: ['비영리 단체 (성경, 도서 자료 배포)'] },
    {
      kind: 'text',
      label: '기간',
      lines: ['2022.10 개발 시작 → 2023.03 공개 기능 완성 → 2023.09, 2025.01 개선 작업 (커밋 기준)'],
    },
    {
      kind: 'text',
      label: '팀 구성',
      lines: ['1인 개발 — 전체 162커밋 중 161커밋 본인 (나머지 1커밋은 고객 측 신청 폼 주소 변경)'],
      // TODO: Figma 14:101 shows "프론트엔드 1인 담당 (서버, 호스팅은 별도)" as a [확인 필요] tag.
      // Confirm who ran the server (API) and hosting. Not shown until confirmed.
    },
    {
      kind: 'list',
      label: '내 역할과 담당 범위',
      groups: [
        {
          items: [
            '공개 화면: 홈, 단체 소개(연혁 더보기), 성경 소개, 소책자 다운로드, 후원, 404 페이지',
            '블로그: 카테고리, 검색, 페이지 이동, 글 상세, 공유',
            '관리자: 로그인, 글 목록, 필터, 글쓰기, 수정(에디터, 대표 이미지 미리보기, 이미지 업로드, 카테고리)',
            '검색 노출용 메타 태그, 카카오톡, 페이스북 공유',
            '오픈 후 개선: 2023.09 코드 정리, 2025.01 상태 관리 방식 교체',
          ],
        },
      ],
    },
    {
      kind: 'tags',
      label: '기술 스택',
      tags: ['React', 'TypeScript', 'SCSS', 'Quill 에디터', 'Redux Toolkit → MobX', 'react-helmet-async'],
    },
    {
      kind: 'links',
      label: '라이브 링크',
      items: [
        {
          text: 'https://www.biblesforkorea.org',
          target: { type: 'external', url: 'https://www.biblesforkorea.org' },
          tone: 'accent',
        },
      ],
    },
  ],
  problem: {
    titleLines: ['글 올릴 때마다 개발자를 부를 수는 없었습니다'],
    body: '단체 소개, 성경, 소책자 배포, 블로그 소식을 한 곳에서 보여줄 홈페이지가 필요했습니다. 글이 자주 올라오는데 그때마다 개발자에게 부탁할 수는 없었습니다.',
  },
  solution: {
    titleLines: ['운영진이 직접 쓰는 홈페이지와 관리자 페이지'],
    body: 'PC, 태블릿, 휴대폰 어디서 봐도 깨지지 않는 홈페이지를 만들고, 운영진이 직접 글을 쓰고 사진을 넣고 카테고리를 고를 수 있는 관리자 페이지를 붙였습니다. 소책자는 동의 확인 후 PDF, EPUB로 바로 받게 하고, 블로그 글은 카카오톡, 페이스북으로 바로 공유되게 했습니다.',
  },
  result: {
    titleLines: ['지금도 운영 중, 2025년까지 개선'],
    body: '사이트는 지금도 biblesforkorea.org에서 운영 중이며, 오픈 후에도 메뉴 추가(온라인 성경, 2023.08)와 코드 정리(2023.09, 2025.01)를 이어서 맡았습니다.',
    // TODO: Figma 14:145 hidden [확인 필요] tag under RESULT (visitor / download numbers, official open date). Nothing to show.
  },
  keyScreens: {
    header: keyHeader('공개 페이지를 그대로 캡처했습니다. 휴대폰에서도 같은 내용이 보입니다.'),
    main: {
      kind: 'browser',
      url: 'www.biblesforkorea.org/blog',
      image: images.case01KeyMain,
      caption: '블로그 목록 — 카테고리를 고르고 검색하면 원하는 글만 모아 봅니다',
    },
    grid: [
      {
        kind: 'browser',
        url: 'www.biblesforkorea.org/books',
        image: images.case01Key1,
        caption: '소책자 — 동의 확인 창을 거쳐 PDF, EPUB를 바로 내려받습니다',
      },
      {
        kind: 'browser',
        url: 'www.biblesforkorea.org/free-bible',
        image: images.case01Key2,
        caption: '성경 소개 — 스터디 바이블 소개와 주문 버튼',
      },
    ],
  },
  techPoints: {
    header: techHeader,
    items: [
      {
        number: '01',
        title: '개발자 없이 글을 올리는 관리자 페이지',
        body: '글쓰기 화면에서 사진을 넣고 미리보기로 확인한 뒤 올립니다. 미래 날짜를 잘못 고르지 않도록 막고, 수정할 때는 처음 쓴 날짜를 그대로 불러옵니다.',
      },
      {
        number: '02',
        title: '공유하면 예쁘게 보이는 글',
        body: '카카오톡으로 보내면 제목, 설명, 썸네일이 함께 뜨도록 설정했고, 검색엔진과 SNS에서 읽는 정보(메타 태그)도 페이지마다 넣었습니다.',
      },
      {
        number: '03',
        title: '오래 쓸 수 있게 정리한 코드',
        body: '오픈 후 불필요한 코드를 걷어내고 구조를 정리해(2023.09), 이후 기능을 추가할 때 다른 곳이 깨지지 않게 했습니다.',
      },
    ],
  },
  cta: {
    title: '직접 글을 올리고 고칠 수 있는 홈페이지가 필요하신가요?',
    subtitle: '만들고 싶은 것을 한두 줄로 보내 주세요.',
    button: caseCtaButton,
  },
  footnote:
    '근거: 고객사 저장소 커밋 기록(본인 161/162, 2022.10–2025.01) | 라이브 사이트 접속 확인(2026-12-09) | 화면은 라이브 공개 페이지 캡처(관리자 글쓰기, 글 상세 화면은 캡처 없음)',
  seo: {
    title: seoTitle('Bibles for Korea 홈페이지, 블로그'),
    description:
      '운영진이 개발자 없이 직접 글과 자료를 올리는 비영리 단체 홈페이지를 혼자 만들고, 오픈 후 2025년까지 개선을 이어갔습니다.',
  },
};

const case02: CaseStudy = {
  slug: 'company-homepage-recruit',
  number: '02',
  shortName: '기업 홈페이지 + 채용 + 관리자',
  eyebrow: 'CASE 02 | IT 서비스 기업',
  title: '기업 홈페이지 | 채용 지원 시스템',
  summary:
    '한/영 기업 홈페이지, 지원자가 직접 쓰는 채용 지원서, 담당자가 쓰는 관리자 페이지까지 첫 버전(v1) 구축부터 v2 전면 개편까지 기획 협의, 프론트, 백엔드를 혼자 맡았습니다.',
  summaryMaxWidth: 860,
  tags: ['기업 홈페이지', '채용 지원 시스템', '관리자 CMS', '한/영 다국어'],
  cover: {
    desktop: { image: images.case02CoverDesktop, url: 'example.com/main', frameWidth: 1080 },
    mobile: { image: images.case02CoverMobile },
  },
  overview: [
    { kind: 'text', label: '고객 유형', lines: ['재직 중인 IT 서비스 기업 (사내 프로젝트)'] },
    {
      kind: 'text',
      label: '기간',
      lines: ['2025.07 ~ 2026.07 (v1 구축 2025.07 ~ 2026.04, v2 전면 개편 2026.04 ~ 2026.07)'],
    },
    { kind: 'text', label: '팀 구성', lines: ['개발 1인(본인) — v1 구축과 v2 전면 개편 모두'] },
    {
      kind: 'list',
      label: '내 역할과 담당 범위',
      groups: [
        {
          items: [
            'v1 구축과 v2 전면 개편의 화면과 서버 전부(기획 협의, 프론트, 백엔드, 관리자)',
            '메인, 회사 소개, 서비스, 미디어센터, 문의 반응형 화면과 애니메이션, 한/영 다국어',
            '관리자: 회사 소개, 팀, 뉴스, 미디어, 유튜브, 번역 문구, 채용 관리',
            '채용: 공고, 지원자 회원가입, 지원서(임시저장, 제출, 취소, 확인 메일, 첨부파일 업로드)',
            '문의 메일 연동, sitemap, robots, 검색 콘솔 등록, www 주소 통일, 자동 배포',
          ],
        },
      ],
    },
    {
      kind: 'tags',
      label: '기술 스택',
      tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'NextAuth', 'i18next', 'AWS S3', 'PM2, Nginx', 'GitHub Actions'],
    },
    {
      kind: 'links',
      label: '라이브 링크',
      // Figma paints this accent, but it is not a link. Rendered as plain text.
      items: [{ text: '비공개 (고객사 요청)', target: null, tone: 'text' }],
    },
  ],
  problem: {
    titleLines: ['채용은 이메일로, 영어 페이지는 없었습니다'],
    body: '회사 소개와 서비스, 뉴스, 채용을 한 곳에서 보여줄 홈페이지가 필요했고, 해외 고객을 위해 영어 버전도 있어야 했습니다. 채용 지원은 이메일로 따로 받고 있어 지원서 정리와 안내 메일이 번거로웠습니다.',
  },
  solution: {
    titleLines: ['한/영 홈페이지 + 지원서 + 관리자 페이지'],
    body: '한/영 전환이 되는 반응형 홈페이지를 만들고, 뉴스, 팀 소개, 채용 공고, 번역 문구까지 담당자가 관리자 페이지에서 직접 바꾸도록 했습니다. 지원자는 사이트에서 회원가입 후 지원서를 쓰다가 임시저장하고 나중에 이어 쓸 수 있으며, 제출, 취소 때마다 확인 메일이 자동으로 갑니다.',
  },
  result: {
    titleLines: ['v1 오픈 후 v2로 전면 개편해 운영 중'],
    body: 'v1을 자체 도메인에 오픈하며 사이트맵, robots 설정, www 주소 통일, 자동 배포까지 마쳤고, 이후 v2로 전면 개편해 지금 운영 중입니다.',
    // TODO: Figma 14:425 [확인 필요] "지원서 접수 몇 백 건". Needs the real application count. Not shown.
  },
  keyScreens: {
    header: keyHeader(
      '지금 운영 중인 v2 공개 페이지와, v2 관리자 화면을 로컬에서 실행해 캡처했습니다. 관리자 화면의 글과 이미지는 모두 예시 데이터입니다.',
    ),
    main: {
      kind: 'browser',
      url: '관리자 v2 | 연혁 관리',
      image: images.case02KeyMain,
      caption:
        '연혁 관리 (v2 관리자) — 연도별 대표 이미지와 월별 성과를 한/영으로 입력하고 실제 화면처럼 미리보기 (예시 데이터)',
    },
    grid: [
      {
        kind: 'browser',
        url: '관리자 v2 | 뉴스 편집',
        image: images.case02Key1,
        caption: '뉴스 작성 — 한글, 영어 버전을 한 화면에서 쓰고 메인 노출까지 설정',
      },
      {
        kind: 'browser',
        url: '관리자 v2 | 뉴스 목록',
        image: images.case02Key2,
        caption: '뉴스 관리 — 뉴스와 공지를 탭, 검색, 임시저장 필터로 관리',
      },
      {
        kind: 'browser',
        url: 'example.com/career/benefit',
        image: images.case02Key3,
        caption: '채용 안내 — 채용 프로세스와 직무 소개 (운영 중인 공개 페이지)',
      },
      {
        kind: 'browser',
        url: 'example.com/en/main',
        image: images.case02Key4,
        caption: '영문 메인 — 버튼 하나로 한국어, 영어 전환',
      },
    ],
  },
  techPoints: {
    header: techHeader,
    items: [
      {
        number: '01',
        title: '지원자가 중간에 나가도 이어 쓰는 지원서',
        body: '임시저장, 뒤로가기 확인 창, 날짜, 이름, 경력 입력 검사를 넣어 잘못된 지원서가 들어오지 않게 했고, 제출, 취소 확인 메일이 자동으로 나갑니다. 사파리 브라우저에서 날짜가 이상하게 저장되던 문제도 고쳤습니다.',
      },
      {
        number: '02',
        title: '번역까지 관리자에서',
        body: '한/영 문구를 관리자 페이지에서 직접 바꿀 수 있어, 영어 문장 하나 고치려고 개발자를 부를 필요가 없습니다.',
      },
      {
        number: '03',
        title: '검색에 잘 잡히고, 수정은 빠르게',
        body: '사이트맵, robots, 언어별 주소 설정, 구글 검색 콘솔 등록, 루트 도메인과 www 주소 통일을 했고, 코드 반영 시 자동으로 배포되도록 만들었습니다.',
      },
    ],
  },
  cta: {
    title: '회사 홈페이지에 채용, 문의 접수까지 붙이고 싶으신가요?',
    subtitle: '지금 쓰는 방식을 알려 주시면 맞춰서 정리해 드립니다.',
    button: caseCtaButton,
  },
  footnote:
    '근거: 회사 저장소 커밋 기록(v1 2025.07–2026.04, v2 전면 개편 2026.04–2026.07) | 라이브 사이트 접속 확인(2026-12-09) | 화면은 운영 중인 v2 공개 페이지와 로컬 실행 v2 관리자(데이터는 예시)',
  seo: {
    title: seoTitle('기업 홈페이지 | 채용 지원 시스템'),
    description:
      '한/영 기업 홈페이지, 지원자가 직접 쓰는 채용 지원서, 담당자가 쓰는 관리자 페이지까지 첫 버전(v1) 구축부터 v2 전면 개편까지 기획 협의, 프론트, 백엔드를 혼자 맡았습니다.',
  },
};

const case03: CaseStudy = {
  slug: 'coffee-farm-erp',
  number: '03',
  shortName: '커피 농가 관리 ERP',
  eyebrow: 'CASE 03 | 커피 로스팅 기업',
  title: '커피 농가 관리 ERP',
  summary:
    '라오스 커피 농가의 농부, 면장, 나무 거래, 수매 기록을 한국 본사와 현지 직원이 함께 관리하는 업무용 웹입니다.',
  summaryMaxWidth: 860,
  tags: ['업무용 관리 시스템(ERP)', '한국어, 라오스어', '프론트엔드 2인 협업'],
  cover: {
    // BrowserFrame only, full 1200 width.
    desktop: { image: images.case03CoverDesktop, url: 'coffee-erp | 로컬 실행 / 더미 데이터', frameWidth: 1200 },
  },
  overview: [
    { kind: 'text', label: '고객 유형', lines: ['커피 로스팅 기업 (라오스 현지 농가 운영)'] },
    {
      kind: 'text',
      label: '기간',
      lines: ['본인 참여 2025.03 ~ 2025.07 (커밋 기준, 약 3.5개월). 프로젝트는 이후에도 다른 개발자가 이어감'],
    },
    {
      kind: 'text',
      label: '팀 구성',
      lines: ['프론트엔드 2명 (본인 + 동료 1명). 서버, API는 백엔드 개발자 담당(본인은 프론트엔드)'],
    },
    {
      kind: 'list',
      label: '내 역할과 담당 범위',
      groups: [
        {
          items: [
            '초기 세팅: 코드 규칙 자동 검사, 커밋 전 검사, 디자인 테마, 색상',
            '공통 입력 부품: 입력칸, 선택, 파일 첨부, 사진 추가, 날짜 선택, 긴 글 입력',
            '화면: 면장 목록, 상세, 등록, 수정, 농부 목록, 상세, 등록, 부관리자 목록, 상세, 수정',
            '화면: 지역, 섹션 목록, 등록, 나무 수령 목록, 등록, 수매 등록',
            '위 화면의 서버 연동과 "등록 → 승인 요청" 생성 연동',
          ],
        },
      ],
    },
    {
      kind: 'text',
      label: '동료 담당 (구분)',
      lines: ['로그인, 승인, 거절 처리 화면, 한국어/라오스어 전환, 구글 지도'],
    },
    {
      kind: 'tags',
      label: '기술 스택',
      tags: ['React 19', 'TypeScript', 'Vite', 'MUI', 'TanStack Query', 'react-hook-form', 'i18next (동료)', 'Google Maps (동료)'],
    },
    {
      kind: 'links',
      label: '라이브 링크',
      items: [{ text: '없음 (사내용, 비공개 서버)', target: null, tone: 'text' }],
    },
  ],
  problem: {
    titleLines: ['현장 기록이 엑셀과 메신저에 흩어져 있었습니다'],
    body: '라오스 현지 농부와 마을 책임자(면장), 커피나무 지급, 수매 기록이 엑셀과 메신저로 흩어져 있어 한국 본사가 현지 상황을 바로 확인하기 어려웠습니다.',
  },
  solution: {
    titleLines: ['등록하면 본사에 승인 요청이 가는 구조'],
    body: '현지 직원이 농부, 나무 수령, 수매 내역을 등록하면 본사에 승인 요청이 올라가는 구조의 관리 화면을 만들었습니다. 저는 등록, 목록, 상세 화면과 모든 화면이 같은 모양으로 쓰는 입력 부품을 맡아, 화면이 늘어도 일관되게 보이고 빠르게 추가되도록 했습니다.',
  },
  result: {
    titleLines: ['핵심 등록 화면을 약 3.5개월 동안 완성'],
    body: '농부, 면장, 지역, 나무 거래, 수매까지 핵심 등록 화면을 약 3.5개월 동안 완성해 넘겼고, 이후 동료가 승인 처리, 다국어 화면을 이어 붙였습니다.',
    // TODO: Figma 14:709 [확인 필요] "농부들이 실제로 잘 사용 중". Needs confirmation of real use (users, launch date). Not shown.
  },
  keyScreens: {
    header: keyHeader('공개 주소가 없는 사내 시스템이라 로컬에서 더미 데이터로 실행해 캡처했습니다.'),
    main: {
      kind: 'browser',
      url: 'coffee-erp | /village-heads/register',
      image: images.case03KeyMain,
      caption: '면장 등록 — 공통 입력 부품(입력칸, 선택, 사진, 계좌)으로 만든 화면. 저장하면 본사 승인 요청으로 올라갑니다',
    },
    grid: [
      {
        kind: 'browser',
        url: 'coffee-erp | /village-heads/trees-transactions',
        image: images.case03Key1,
        caption: '나무 수령 목록 — 농부, 품종, 수량, 일자를 한눈에',
      },
      {
        kind: 'browser',
        url: 'coffee-erp | /village-heads/farmers',
        image: images.case03Key2,
        caption: '농부 목록 — 이름, 소속 면장, 섹션별로 농부 정보를 한눈에',
      },
    ],
  },
  techPoints: {
    header: techHeader,
    items: [
      {
        number: '01',
        title: '한 번 만든 입력칸을 모든 화면에서 재사용',
        body: '입력칸, 날짜 선택, 사진 첨부를 공통 부품으로 먼저 만들어, 새 화면을 빨리 만들 수 있고 화면마다 모양이 달라지지 않습니다.',
      },
      {
        number: '02',
        title: '등록하면 바로 승인 요청',
        body: '현지 직원이 등록한 정보가 본사 승인을 거쳐야 확정되도록 연결해, 잘못된 기록이 바로 반영되지 않습니다.',
      },
      {
        number: '03',
        title: '실수를 줄이는 개발 환경',
        body: '코드를 저장, 커밋할 때 형식과 쓰지 않는 코드를 자동 검사하도록 처음부터 설정해, 두 명이 함께 작업해도 코드가 엉키지 않았습니다.',
      },
    ],
  },
  cta: {
    title: '엑셀로 관리하던 업무를 웹으로 옮기고 싶으신가요?',
    subtitle: '지금 쓰는 표를 보여 주시면 필요한 화면부터 정리해 드립니다.',
    button: caseCtaButton,
  },
  footnote:
    '근거: 고객사 프론트엔드 저장소 커밋 기록(본인 2025.03–2025.07, 동료 커밋과 구분) | 서버 저장소는 백엔드 개발자 커밋(본인 0) | 화면은 로컬 실행 + 더미 데이터 캡처(실제 농부 정보, 서버 주소 없음)',
  seo: {
    title: seoTitle('커피 농가 관리 ERP'),
    description:
      '라오스 커피 농가의 농부, 면장, 나무 거래, 수매 기록을 한국 본사와 현지 직원이 함께 관리하는 업무용 웹입니다.',
  },
};

const case04: CaseStudy = {
  slug: 'kodex-online-expo',
  number: '04',
  shortName: '온라인 국방 전시회',
  eyebrow: 'CASE 04 | 전시, 행사 플랫폼 운영사',
  title: '온라인 국방 전시회',
  summary:
    '국방 전시 자료와 부품, 기업 정보를 조건별로 찾아보는 한/영 전시 사이트의 화면을 약 4주 동안 전담했습니다.',
  summaryMaxWidth: 880,
  tags: ['한/영 다국어', '반응형', '검색, 필터'],
  cover: {
    desktop: { image: images.case04CoverDesktop, url: 'defense-expo | 로컬 실행 / 더미 데이터', frameWidth: 1080 },
    mobile: { image: images.case04CoverMobile },
  },
  overview: [
    { kind: 'text', label: '고객 유형', lines: ['전시, 행사 플랫폼 운영사 (온라인 국방 전시회)'] },
    {
      kind: 'text',
      label: '기간',
      lines: ['2024.12.28 ~ 2025.01.21 | 약 4주 (본인 커밋 기준, 핵심 화면은 01.15까지 완성)'],
    },
    {
      kind: 'text',
      label: '팀 구성',
      lines: [
        '프론트엔드 1인(본인). 서버, 콘텐츠, 이미지는 고객사 측, 오픈 후 추가 페이지, 분석 도구 삽입은 다른 개발자',
      ],
    },
    {
      kind: 'list',
      label: '내 역할과 담당 범위',
      lead: '프론트엔드 화면 전담',
      groups: [
        {
          items: [
            '초기 개발 환경과 전체 레이아웃',
            '메인 홈, 국군 박물관, 사이트 소개, 오늘의 군사용어',
            '조건 검색(필터, 갤러리 보기, 검색어 자동 완성), 부품 목록',
            '자료 상세(탭, 사진, 사양, 위치), 사이트맵 검색',
            '한/영 전환, 전 페이지 반응형, 로고, 파비콘 교체',
          ],
        },
      ],
    },
    { kind: 'tags', label: '기술 스택', tags: ['React', 'TypeScript', 'Vite', 'MUI', 'i18next'] },
    {
      kind: 'links',
      label: '라이브 링크',
      items: [
        {
          text: 'odex.kr',
          target: { type: 'external', url: 'https://odex.kr/' },
          tone: 'accent',
        },
        {
          text: '납품 후 고객사와 다른 개발자가 이어서 수정해, 현재 사이트는 이 사례의 화면과 일부 다릅니다. 아래 화면은 납품 당시 코드를 로컬 실행 + 더미 데이터로 캡처했습니다.',
          target: null,
          tone: 'text',
        },
      ],
    },
  ],
  problem: {
    titleLines: ['자료는 많은데 찾기 어렵고, 한국어뿐'],
    body: '오프라인 국방 전시의 자료, 부품, 기업 정보를 온라인에서도 찾아볼 수 있어야 했고, 해외 방문자를 위해 영어도 필요했습니다. 자료 종류가 많아 원하는 항목을 빨리 찾게 하는 것이 핵심이었습니다.',
  },
  solution: {
    titleLines: ['좁혀 가는 검색 + 탭으로 나눈 상세'],
    body: '분류, 조건을 골라 좁혀 가는 검색 화면과 사진 위주 갤러리 보기, 검색어 자동 완성을 만들고, 자료마다 사진, 사양, 기업 정보를 탭으로 나눈 상세 화면을 붙였습니다. 모든 화면에 한/영 전환과 휴대폰 화면 대응을 넣었습니다.',
  },
  result: {
    titleLines: ['약 4주 만에', '검색, 상세, 다국어, 반응형 인계'],
    body: '약 4주 만에 검색, 상세, 다국어, 반응형까지 갖춘 프론트엔드를 넘겼고, 고객사는 이 위에 페이지를 추가하며 운영을 이어갔습니다.',
    // TODO: Figma 25:384 [확인 필요] "여러 방산업체 추가 계약으로 이어졌다고 전해 들음". Hearsay; needs client confirmation. Not shown.
  },
  keyScreens: {
    header: keyHeader('모든 화면은 로컬 실행 + 가상 업체, 제품 더미 데이터로 캡처했습니다.'),
    main: {
      kind: 'browser',
      url: 'defense-expo | /resource/소형정찰드론',
      image: images.case04KeyMain,
      caption: '자료 상세 — 사진, 사양, 기업 정보를 탭으로 나눠 한 화면에',
    },
    grid: [
      {
        kind: 'browser',
        url: 'defense-expo | /resource/소형정찰드론',
        image: images.case04Key1,
        caption: '상세 하단 탭 — 제조사, 분류, 부품, 키워드로 연결된 자료 이어 보기',
      },
      {
        kind: 'browser',
        url: 'defense-expo | /facet/Company',
        image: images.case04Key2,
        caption: '영문 화면 — 버튼 하나로 전체 사이트가 영어로',
      },
      {
        kind: 'browser',
        url: 'defense-expo | /',
        image: images.case04Key3,
        caption: '메인 홈 — 전시 소개와 주요 서비스 바로가기',
      },
      {
        kind: 'image',
        image: images.case04KeyMobilePair,
        caption: '휴대폰 화면 — 홈과 조건 검색을 휴대폰 크기에 맞춰 다시 배치',
      },
    ],
  },
  techPoints: {
    header: techHeader,
    items: [
      {
        number: '01',
        title: '많은 자료에서 원하는 것만 빠르게',
        body: '조건을 바꿀 때마다 결과가 바로 바뀌고, 검색창은 입력 중에 후보를 보여 줍니다. 조건이 바뀌었는데 결과가 그대로이던 문제도 잡았습니다.',
      },
      {
        number: '02',
        title: '한 번에 만든 한/영 사이트',
        body: '화면 문구를 언어별 파일로 분리해, 버튼 하나로 전체 사이트 언어가 바뀌고 나중에 문구만 따로 고칠 수 있습니다.',
      },
      {
        number: '03',
        title: '휴대폰에서도 같은 정보',
        body: '홈, 검색, 갤러리, 상세를 모두 휴대폰 크기에 맞춰 다시 배치했습니다.',
      },
    ],
  },
  cta: {
    title: '자료가 많은 사이트, 해외 방문자용 영어 버전이 필요하신가요?',
    subtitle: '어떤 자료를 보여 주고 싶은지 알려 주세요.',
    button: caseCtaButton,
  },
  footnote:
    '근거: 고객사 저장소 커밋 기록(본인 49커밋, 2024-12-28 ~ 2025-01-21)과 화면 라우트 | 캡처는 로컬 실행 + 목업 API 응답(가상 업체, 제품)',
  seo: {
    title: seoTitle('온라인 국방 전시회'),
    description:
      '국방 전시 자료와 부품, 기업 정보를 조건별로 찾아보는 한/영 전시 사이트의 화면을 약 4주 동안 전담했습니다.',
  },
};

const case05: CaseStudy = {
  slug: 'care-admin-console',
  number: '05',
  shortName: '돌봄 기관 관리자 콘솔 + AI 리포트',
  eyebrow: 'CASE 05 | 돌봄 서비스 (사내 제품)',
  title: '돌봄 기관 관리자 콘솔 + AI 돌봄 리포트',
  summary:
    '요양 기관 관리자가 보호사 근태, 어르신 등록, 공지, 교육자료, AI 돌봄 리포트를 한곳에서 관리하는 웹 콘솔을 만들고, 리포트 서버 기능 일부를 함께 개발했습니다.',
  summaryMaxWidth: 880,
  tags: ['관리자 콘솔', 'AI 리포트', '권한별 메뉴'],
  cover: {
    // BrowserFrame only, full 1200 width.
    desktop: { image: images.case05CoverDesktop, url: 'care-console | 로컬 실행 / 더미 데이터', frameWidth: 1200 },
  },
  overview: [
    {
      kind: 'text',
      label: '고객 유형',
      lines: ['사내 서비스 — 요양 기관, 보호자, 보호사를 잇는 돌봄 기록 서비스'],
    },
    {
      kind: 'text',
      label: '기간',
      lines: ['웹 2025.09 ~ 2025.12 | 서버 2025.10 ~ 2025.12 (커밋 기준, 약 3개월)'],
    },
    {
      kind: 'text',
      label: '팀 구성',
      lines: [
        '웹 화면 1인(본인, 웹 커밋 전부). 서버는 본인 + 동료 2~3명',
        '동료 담당: 서버 기본 구조, 로그인 인증, 문자, 푸시 발송 기반, AI 리포트 시스템 기본 구조, 초대장 딥링크, Docker 구성',
      ],
    },
    {
      kind: 'list',
      label: '내 역할과 담당 범위',
      groups: [
        {
          heading: '웹 (화면 전체)',
          items: [
            '화면 구조(상단, 좌측 메뉴), 권한별 메뉴 제한',
            '로그인, 회원가입, 카카오 로그인, 자동 로그인',
            '홈 대시보드, 보호사 관리, 근태, 어르신 등록, 목록, 가입 승인, 사용자 관리, 기관 설정',
            '공지사항, 교육자료(파일 업로드, 다운로드), 리포트, 교육, 긴급호출 통계, AI 리포트 목록',
            'Storybook 공통 부품 문서화',
          ],
        },
        {
          heading: '서버 (일부)',
          items: [
            '보호사 근태 API, 리포트 통계 API, AI 리포트 목록, PDF 다운로드',
            '음성 기록 → 텍스트 변환(STT) 로직, AI 분석 프롬프트 개선, 기록 수정 시 리포트 다시 만들기',
            '공지, 교육자료 푸시 알림, 초대 링크 생성, 발송, 테스트 코드',
          ],
        },
      ],
    },
    {
      kind: 'tags',
      label: '기술 스택',
      tags: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Storybook', 'NestJS', 'Prisma', 'OpenAI API', 'BullMQ'],
    },
    {
      kind: 'links',
      label: '라이브 링크',
      items: [
        {
          text: '없음 — 기관 전용 서비스(로그인 필요). 화면은 로컬 실행 + 더미 데이터로 캡처',
          target: null,
          tone: 'text',
        },
      ],
    },
  ],
  problem: {
    titleLines: ['여러 도구에 흩어진 기관 업무'],
    body: '요양 기관 관리자는 보호사 출퇴근, 어르신 정보, 보호자 안내, 교육 이수를 여러 도구로 따로 챙기고 있었습니다. 보호사가 남긴 돌봄 기록도 관리자가 일일이 읽어야 해 정리에 시간이 들었습니다.',
  },
  solution: {
    titleLines: ['한 화면 콘솔 + 음성 기록 AI 요약'],
    body: '관리자가 한 화면에서 근태, 어르신, 공지, 교육자료를 관리하고, 권한(기관 관리자/전체 관리자)에 따라 보이는 메뉴가 달라지는 웹 콘솔을 만들었습니다. 서버에서는 보호사의 음성 기록을 글로 바꾸고 AI가 요약한 돌봄 리포트를 만들어, 관리자가 목록에서 보고 PDF로 내려받을 수 있게 했습니다.',
  },
  result: {
    titleLines: ['약 3개월 만에 콘솔 전체 + AI 리포트 흐름 완성'],
    body: '기관용 웹 콘솔 전체와 AI 리포트 조회, 통계 흐름을 약 3개월 만에 완성했습니다.',
    // TODO: Figma 25:390 [확인 필요] "현재 사용 중, 2개 기관에서 활용 중 (추정치, 확인 후 조정)". Needs real launch status and number of institutions. Not shown.
  },
  keyScreens: {
    header: keyHeader('모든 화면은 로컬 실행 + 더미 데이터(가명, 가짜 연락처)로 캡처했습니다.'),
    main: {
      kind: 'browser',
      url: 'care-console | /caregiver-manage',
      image: images.case05KeyMain,
      caption: '보호사 근태 관리 — 출근, 퇴근, 조퇴 현황과 근태 정정 요청 처리',
    },
    grid: [
      {
        kind: 'browser',
        url: 'care-console | /senior-manage',
        image: images.case05Key1,
        caption: '어르신 등록, 목록 — 등록하고 보호자 초대까지 한 화면에서',
      },
      {
        kind: 'browser',
        url: 'care-console | /report/emergency-statistic',
        image: images.case05Key2,
        caption: '긴급 호출 통계 — 유형별, 일별 호출 현황과 호출 목록',
      },
      {
        kind: 'browser',
        url: 'care-console | /report/ai-statistic',
        image: images.case05Key3,
        caption: 'AI 돌봄 리포트 — 기간별 추이와 리포트 목록, PDF로 내려받기',
      },
      {
        kind: 'text-card',
        eyebrow: 'Component docs',
        title: '공통 부품 문서 (Storybook)',
        body: '버튼, 칩, 표, 모달 같은 화면 부품을 Storybook에 문서로 정리했습니다. 새 화면을 만들 때 이미 만든 부품을 그대로 가져다 써서, 화면이 늘어도 모양이 흩어지지 않습니다.',
        tags: ['버튼', '칩', '표', '모달', '공통 레이아웃'],
        caption: '공통 부품 문서 — 같은 부품을 문서로 남겨 새 화면에서 재사용',
      },
    ],
  },
  techPoints: {
    header: techHeader,
    items: [
      {
        number: '01',
        title: '권한에 맞는 화면만',
        body: '기관 관리자와 전체 관리자가 같은 사이트를 쓰지만, 각자 볼 수 있는 메뉴와 데이터만 보이도록 나눴습니다. 로그아웃하면 화면에 남은 정보도 모두 지웁니다.',
      },
      {
        number: '02',
        title: '음성 기록 → AI 요약 리포트',
        body: '보호사가 남긴 음성을 글로 바꾸고 AI가 요약하도록 연결했고, 기록이 수정되면 리포트도 다시 만들어집니다. 관리자는 PDF로 내려받아 보호자에게 전달할 수 있습니다.',
      },
      {
        number: '03',
        title: '부품을 문서로 남겨 빠르게',
        body: '화면 부품을 Storybook에 정리해 두어, 새 화면을 만들 때 같은 모양을 빠르게 재사용합니다.',
      },
    ],
  },
  cta: {
    title: '매일 반복되는 직원 관리, 기록 정리, 웹으로 줄이고 싶으신가요?',
    subtitle: '지금 하는 방식을 알려 주시면 화면부터 같이 그려 드립니다.',
    button: caseCtaButton,
  },
  footnote:
    '근거: 웹, 서버 저장소 커밋 기록(웹 189커밋 전부 본인, 2025-09 ~ 2025-12 / 서버 본인 커밋 2025-10 ~ 2025-12) | 캡처는 로컬 실행 + 목업 응답(가명, 더미 수치, 실제 기관, 어르신 정보 없음)',
  seo: {
    title: seoTitle('돌봄 기관 관리자 콘솔 + AI 돌봄 리포트'),
    description:
      '요양 기관 관리자가 보호사 근태, 어르신 등록, 공지, 교육자료, AI 돌봄 리포트를 한곳에서 관리하는 웹 콘솔을 만들고, 리포트 서버 기능 일부를 함께 개발했습니다.',
  },
};

const case06: CaseStudy = {
  slug: 'team-balancer',
  number: '06',
  shortName: '모집, 신청, 팀 배정 서비스',
  eyebrow: 'CASE 06 | 게임 커뮤니티 (외주 실서비스)',
  title: '내전 팀 밸런서',
  summary:
    '큰 게임 클랜이 카카오톡으로 하던 경기 모집, 신청, 팀 짜기, 공지를 웹 한 곳으로 옮긴 서비스를 기획부터 배포까지 혼자 만들었습니다.',
  summaryMaxWidth: 880,
  tags: ['기획~배포 1인', '자동 팀 배정', '권한 관리'],
  cover: {
    desktop: { image: images.case06CoverDesktop, url: 'naejeon | 로컬 실행 / 더미 데이터', frameWidth: 1000 },
    mobile: { image: images.case06CoverMobile },
  },
  overview: [
    {
      kind: 'text',
      label: '고객 유형',
      lines: ['게임 커뮤니티 (클랜 회원 약 460명 대상으로 기획) — 본인이 직접 기획한 실서비스'],
    },
    {
      kind: 'text',
      label: '기간',
      lines: ['2026.11 (저장소 커밋 2026-11-26 ~ 11-30, PR 단위 병합)'],
    },
    { kind: 'text', label: '팀 구성', lines: ['1인 — 커밋 전부 본인, PR #2~#64 병합'] },
    {
      kind: 'list',
      label: '내 역할과 담당 범위',
      lead: '기획부터 배포까지 전부',
      groups: [
        {
          items: [
            '기획서, 요구사항, 화면 흐름 작성',
            '화면 전체: 가입, 승인 대기, 방, 경기 만들기, 신청서, 마감, 팀 배정 보드, 공지 복사, 알림, 변경 기록, 관리자',
            '데이터베이스 설계와 접근 권한 규칙, 서버 함수',
            '자동 테스트, 자동 검사(CI), 보안 점검, 배포',
            '사용성 개선 4차례(UX v1~v4)',
          ],
        },
      ],
    },
    {
      kind: 'tags',
      label: '기술 스택',
      tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Supabase', 'Vercel', 'GitHub Actions'],
    },
    {
      kind: 'links',
      label: '라이브 링크',
      items: [
        {
          text: 'naejeon-team-balancer.vercel.app',
          target: { type: 'external', url: 'https://naejeon-team-balancer.vercel.app' },
          tone: 'accent',
        },
        { text: '로그인 필요. 아래 화면은 로컬 실행 + 가상 닉네임 데모 데이터로 캡처', target: null, tone: 'text' },
      ],
    },
  ],
  problem: {
    titleLines: ['카톡 투표, 댓글로 손으로 짜던 팀'],
    body: '커뮤니티 관리자가 경기 때마다 카카오톡 투표로 참가자를 받고, 댓글로 실력 점수를 다시 받고, 명단을 정리해 손으로 팀을 짜고 공지를 썼습니다. 댓글 형식이 제각각이라 다시 받는 일이 잦았고, 마감 후 추가, 불참은 개인 메시지로 따로 챙겨야 했습니다.',
  },
  solution: {
    titleLines: ['신청 → 자동 마감 →', '버튼 한 번에 팀 배정'],
    body: '회원이 직접 신청하면 신청 기간이 끝날 때 자동으로 잠기고, 실력 점수는 회원 정보에 한 번만 저장되게 했습니다. 관리자는 마감된 명단으로 버튼 한 번에 실력이 고른 팀을 만들고, 완성된 공지 문구를 복사해 바로 올립니다. 여러 관리자가 각자 맡은 모임을 섞이지 않게 운영하도록 권한도 나눴습니다.',
  },
  result: {
    titleLines: ['실서비스 배포, 화면, 문구 네 차례 개선'],
    body: '실서비스로 배포했고, 점검 결과를 반영해 화면과 문구를 네 차례 다듬었습니다 (UX v1~v4).',
    // TODO: Figma 25:400 [확인 필요] "가입자 약 470명". Needs a current member count from the service. Not shown.
  },
  keyScreens: {
    header: keyHeader('모든 화면은 로컬 실행 + 가상 닉네임 데모 데이터로 캡처했습니다.'),
    main: {
      kind: 'browser',
      url: 'naejeon | /matches/…/rounds',
      image: images.case06KeyMain,
      caption: '전체 라운드 — 라운드마다 자동으로 나뉜 팀 구성을 한 화면에서 확인',
    },
    grid: [
      {
        kind: 'browser',
        url: 'naejeon | /',
        image: images.case06Key1,
        caption: '홈 — 처리할 일과 신청 가능한 경기를 한눈에',
      },
      {
        kind: 'browser',
        url: 'naejeon | /matches/…',
        image: images.case06Key2,
        caption: '경기 상세, 참가 신청 — 마감까지 남은 시간과 참가자 명단',
      },
      {
        kind: 'browser',
        url: 'naejeon | /matches/…/manage/notice',
        image: images.case06Key3,
        caption: '공지 자동 생성 — 완성된 팀 공지 문구를 복사해 바로 올리기',
      },
      {
        kind: 'browser',
        url: 'naejeon | /admin/approvals',
        image: images.case06Key4,
        caption: '가입 승인 관리 — 새 회원 가입을 승인, 보류, 거절',
      },
    ],
  },
  techPoints: {
    header: techHeader,
    items: [
      {
        number: '01',
        title: '마감이 저절로',
        body: '신청 기간이 끝나면 화면뿐 아니라 서버에서도 신청이 잠겨, 늦게 누른 신청이 끼어드는 일이 없습니다.',
      },
      {
        number: '02',
        title: '권한별로 안전하게',
        body: '전체 관리자, 모임 관리자, 회원이 볼 수 있는 데이터를 데이터베이스 단계에서 나눠, 화면을 우회해도 남의 모임 정보를 바꿀 수 없게 했습니다.',
      },
      {
        number: '03',
        title: '고칠 때마다 자동 점검',
        body: '코드를 올릴 때마다 타입 검사, 테스트, 빌드, 비밀키 노출 검사가 자동으로 돌아가, 수정하다가 다른 기능을 망가뜨리는 일을 줄였습니다.',
      },
    ],
  },
  cta: {
    title: '예약, 신청을 카카오톡이나 구글폼으로 받고 계신가요?',
    subtitle: '지금 쓰는 방식을 알려 주시면 마감, 명단 정리까지 자동으로 되는 화면을 만들어 드립니다.',
    button: caseCtaButton,
  },
  footnote:
    '근거: 개인 저장소 커밋, 병합 PR 기록(커밋 전부 본인, 2026-11-26 ~ 11-30), 기획서, README, CI 설정, 라이브 주소 응답 확인(2026-12-09) | 캡처는 로컬 실행 + 목업(가상 닉네임)',
  seo: {
    title: seoTitle('내전 팀 밸런서'),
    description:
      '큰 게임 클랜이 카카오톡으로 하던 경기 모집, 신청, 팀 짜기, 공지를 웹 한 곳으로 옮긴 서비스를 기획부터 배포까지 혼자 만들었습니다.',
  },
};

/** Figma order (CASE 01 to 06). */
export const cases: CaseStudy[] = [case01, case02, case03, case04, case05, case06];

export function getCase(slug: string): CaseStudy | undefined {
  return cases.find((c) => c.slug === slug);
}

export function caseNeighbors(slug: CaseSlug): { prev: CaseStudy | null; next: CaseStudy | null } {
  const i = cases.findIndex((c) => c.slug === slug);
  return { prev: i > 0 ? cases[i - 1] : null, next: i >= 0 && i < cases.length - 1 ? cases[i + 1] : null };
}
