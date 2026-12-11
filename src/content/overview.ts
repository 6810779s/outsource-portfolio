/**
 * Overview page content. Text is verbatim from Figma 02 Overview
 * (desktop 14:2, mobile 15:193) as transcribed in docs/design-spec.md 1.
 *
 * Not included on purpose (hidden in Figma or not allowed on the site):
 * - [확인 필요] pills on the hero metrics (74:359-363, 75:372-376)
 * - Testimonials section (74:428, 75:421). There are no testimonials.
 * - Kmong contact row (14:900, 16:493). See site.contact.kmongUrl.
 * - "Need Check" dashed boxes over Work cards.
 */
import { images } from './cases';
import { mailTarget, site } from './site';
import type { OverviewContent } from './types';

export const overview: OverviewContent = {
  hero: {
    tag: '기획부터 배포까지 전담하는 프리랜서 개발자',
    headlineLines: ['홈페이지부터', '관리자 페이지까지,', '한 사람이 끝까지', '만듭니다'],
    audience: '소상공인, 단체, 스타트업을 위한 홈페이지와 관리자 페이지',
    intro:
      '기획부터 디자인 시안, 개발, 배포까지 혼자 맡는 프리랜서 개발자 장은희입니다. 무엇을 만들지 같이 정리하고, PC, 모바일 화면과 직접 글, 사진을 바꿀 수 있는 관리자 페이지까지 만든 뒤, 오픈 후 수정도 맡습니다.',
    ctas: [
      { label: '프로젝트 상담하기', target: { type: 'section', id: 'contact' }, variant: 'primary', arrow: true },
      { label: '작업 사례 보기', target: { type: 'section', id: 'work' }, variant: 'secondary', arrow: false },
    ],
    visual: {
      desktop: { image: images.case01CoverDesktop, url: 'biblesforkorea.org' },
      mobile: { image: images.case01CoverMobile },
    },
    metrics: [
      {
        kind: 'number',
        value: '3',
        unit: '년+',
        label: '실무 개발 경력',
        note: 'IT 기업 2곳, 심리연구 기업 1곳, 프리랜서',
      },
      {
        kind: 'number',
        value: '2',
        unit: '년+',
        label: '오픈 후 직접 개선',
        note: 'Bibles for Korea, 2022.10~2025.01',
      },
      {
        kind: 'number',
        value: '4',
        unit: '건',
        label: '외주 프로젝트',
        note: '홈페이지, ERP, 전시 사이트, 팀 배정 서비스',
      },
    ],
  },

  work: {
    header: {
      eyebrow: 'Selected Work',
      title: '대표 작업',
      description: '혼자 끝까지 만든 사이트부터 팀에서 맡은 업무용 화면까지, 실제 결과물 화면입니다.',
    },
    cards: [
      {
        slug: 'bfk-homepage-cms',
        category: '홈페이지, CMS',
        title: '비영리 단체 홈페이지, CMS',
        description: '운영진이 직접 글을 올리는 홈페이지를 혼자 만들었습니다',
        metaLeft: '2022.10–2025.01 | 운영 중',
        metaRight: '외주 | 프론트엔드 1인',
        image: { ...images.case01KeyMain, alt: '비영리 단체 홈페이지 블로그 목록 화면' },
        size: 'L',
        desktopOrder: 1,
        mobileOrder: 1,
      },
      {
        slug: 'kodex-online-expo',
        category: '검색 사이트',
        title: '온라인 국방 전시 사이트',
        description: '약 4주 만에 검색, 상세, 한/영 전환, 반응형 완성',
        metaLeft: '2024.12–2025.01',
        metaRight: '외주 | 프론트 전담',
        image: { ...images.case04CoverDesktop, alt: '온라인 국방 전시 사이트 화면' },
        size: 'M',
        desktopOrder: 2,
        mobileOrder: 4,
      },
      {
        slug: 'coffee-farm-erp',
        category: '업무용 웹앱',
        title: '커피 농가 관리 ERP',
        description: '농부, 면장, 나무 거래 등록 화면과 공통 입력 컴포넌트 담당',
        metaLeft: '2025.03–07',
        metaRight: '외주 | 프론트 2인 중 1명',
        image: { ...images.case03KeyMain, alt: '커피 농가 관리 ERP 면장 등록 화면' },
        size: 'M',
        desktopOrder: 3,
        mobileOrder: 3,
      },
      {
        slug: 'company-homepage-recruit',
        category: '홈페이지, 채용 접수',
        title: '기업 홈페이지, 채용 시스템',
        description: '한/영 홈페이지, 채용 접수, 관리자를 혼자 구축하고 v2 개편까지 진행',
        metaLeft: '2025.07–2026.04 | 운영 중',
        metaRight: '회사 | 1인 풀스택',
        image: { ...images.case02CoverDesktop, alt: '기업 홈페이지, 채용 시스템 화면' },
        size: 'L',
        desktopOrder: 4,
        mobileOrder: 2,
      },
      {
        slug: 'care-admin-console',
        category: '관리자, 대시보드',
        title: '돌봄 기관 관리자 콘솔',
        description: '기관 관리자 웹과 AI 돌봄 리포트 서버 작업',
        metaLeft: '2025.09–12',
        metaRight: '회사 | 웹 전담 + 서버 일부',
        image: { ...images.case05CoverDesktop, alt: '돌봄 기관 관리자 콘솔 화면' },
        size: 'M',
        desktopOrder: 5,
        mobileOrder: 5,
      },
      {
        slug: 'team-balancer',
        category: '신청 접수',
        title: '모집, 신청, 팀 배정 서비스',
        description: '신청서 접수, 마감, 자동 팀 배정, 공지를 한 곳에서',
        metaLeft: '2026.11 | 배포 완료',
        metaRight: '외주 | 1인 개발',
        image: { ...images.case06CoverDesktop, alt: '모집, 신청, 팀 배정 서비스 화면' },
        size: 'M',
        desktopOrder: 6,
        mobileOrder: 6,
      },
    ],
    privateNote: '이 외에 고객사 요청으로 비공개인 프로젝트 2건이 있습니다 (거래소 웹, 대기업 관제 시스템)',
    cta: {
      text: '비슷한 사이트가 필요하신가요? 사례를 보고 편하게 물어보세요',
      button: { label: '프로젝트 상담하기', target: { type: 'section', id: 'contact' }, variant: 'primary', arrow: true },
    },
  },

  process: {
    header: {
      eyebrow: 'Process',
      title: '진행 과정',
      description: '상담부터 오픈 후 수정까지, 단계마다 직접 확인하실 수 있는 결과물을 드립니다.',
    },
    deliverableLabel: '산출물',
    steps: [
      {
        number: '01',
        title: '상담',
        description: '만들고 싶은 것, 예산, 오픈 날짜를 듣고 꼭 필요한 기능부터 범위를 정합니다.',
        deliverable: '범위 정리표, 견적서',
      },
      {
        number: '02',
        title: '기획, 디자인',
        description:
          "페이지 구성과 기능 목록, 화면 흐름을 정리하고 간단한 디자인 시안을 보여드립니다. 개발 중 '이게 아니었는데'를 줄이는 단계입니다.",
        deliverable: '기능 목록 | 화면 흐름도 | 디자인 시안',
      },
      {
        number: '03',
        title: '개발',
        description: 'PC, 모바일 화면을 함께 만들고, 진행 중인 결과를 링크로 공유해 직접 눌러 보실 수 있게 합니다.',
        deliverable: '테스트 링크',
      },
      {
        number: '04',
        title: '검수',
        description: 'PC, 태블릿, 휴대폰에서 직접 확인하고, 요청하신 수정 사항을 목록으로 관리해 빠짐없이 반영합니다.',
        deliverable: '수정 반영 체크리스트',
      },
      {
        number: '05',
        title: '오픈, 유지보수',
        description: '사이트를 공개하고, 관리자 페이지 사용법을 안내합니다. 오픈 후 생기는 오류와 변경 요청도 맡습니다.',
        deliverable: '사용 안내 | 오픈 후 수정 지원 (무상 기간 1개월)',
      },
    ],
  },

  services: {
    header: {
      eyebrow: 'Services',
      title: '이런 작업을 맡습니다',
      description: '작은 랜딩 페이지부터 직원이 매일 쓰는 업무 화면까지 만듭니다.',
    },
    // Open sale: first 5 projects (user decision 2026-12-11). Lower `remaining` by 1 for each
    // signed project; at 0 the site shows regular prices only.
    promo: { total: 5, remaining: 5 },
    vatNote: '모든 가격은 부가세(VAT) 별도입니다.',
    items: [
      {
        number: '01',
        title: '랜딩 페이지',
        description: '서비스나 이벤트를 소개하는 한 페이지, PC와 모바일 대응',
        regularPrice: '30만 원',
        salePrice: '20만 원부터',
        duration: '| 약 3일',
        related: '관련 사례: 비영리 단체',
        regularPriceText: '30만 원부터 | 약 3일',
      },
      {
        number: '02',
        title: '반응형 홈페이지',
        description: '5페이지 내외의 회사, 단체 홈페이지와 검색 노출 기본 설정',
        regularPrice: '80만 원',
        salePrice: '50만 원부터',
        duration: '| 약 1주',
        related: '관련 사례: 비영리 단체, 기업 홈페이지',
        regularPriceText: '80만 원부터 | 약 1주',
      },
      {
        number: '03',
        title: '관리자 페이지',
        description: '글, 사진, 공지를 개발자 없이 직접 올리고 고치는 화면',
        regularPrice: '100만 원',
        salePrice: '70만 원부터',
        duration: '| 약 1주',
        related: '관련 사례: 비영리 단체, 기업 홈페이지, 돌봄 콘솔',
        regularPriceText: '100만 원부터 | 약 1주',
      },
      {
        number: '04',
        title: '다국어 작업',
        description: '언어 1개 추가, 언어 전환 버튼과 번역 문구 관리',
        regularPrice: '30만 원',
        salePrice: '20만 원부터',
        duration: '| 약 3일',
        related: '관련 사례: 기업 홈페이지(한/영), 국방 전시(한/영), 커피 ERP(한/라오스어, 팀 작업)',
        regularPriceText: '30만 원부터 | 약 3일',
      },
      {
        number: '05',
        title: '반응형 전환, 사이트 개선',
        description: '모바일에서 깨지는 화면 수정, 느린 화면 개선',
        regularPrice: '20만 원',
        salePrice: '10만 원부터',
        duration: '| 약 2일',
        related: '관련 사례: 비영리 단체 리팩터링, 기업 홈페이지',
        regularPriceText: '20만 원부터 | 약 2일',
      },
      {
        number: '06',
        title: '유지보수',
        description: '오픈 후 문구, 이미지 수정과 오류 대응',
        regularPrice: '월 20만 원',
        salePrice: '월 10만 원부터',
        duration: '| 요청 후 1~2일 내 반영',
        related: '관련 사례: 비영리 단체 (오픈 후 2년 이상 운영 지원)',
        regularPriceText: '월 20만 원부터 | 요청 후 1~2일 내 반영',
      },
    ],
    design: {
      title: '디자인 시안도 함께 드립니다',
      body: '따로 디자이너가 없어도 시작하실 수 있습니다. 참고하실 사이트를 바탕으로 깔끔한 기본 디자인 시안을 먼저 보여드리고, 확인을 받은 뒤 개발합니다. 다만 브랜딩이나 일러스트처럼 전문 디자인이 필요하거나 시안 스타일이 원하시는 방향과 맞지 않으면, 디자이너는 따로 구해 주셔야 합니다. 디자이너가 만든 시안(Figma 등)이 있으면 그대로 개발합니다.',
    },
    note: '기간은 자료를 받은 날부터 계산합니다. 예약, 신청 접수나 업무용 웹앱 같은 맞춤 개발은 상담 후 견적을 드립니다.',
  },

  stack: {
    header: {
      eyebrow: 'Tech Stack',
      title: '화면과 서버를 함께 다룹니다',
      description: '화면(React, Next.js)과 서버(Node.js)를 함께 다루기 때문에 중간에 담당자가 바뀌지 않습니다.',
    },
    groups: [
      {
        name: 'Front',
        nameKo: '화면',
        items: ['React', 'Next.js', 'TypeScript', 'TanStack Query', 'MobX', 'Zustand', 'MUI', 'Tailwind CSS', 'Storybook', 'i18next'],
      },
      {
        name: 'Back',
        nameKo: '서버',
        items: ['Node.js', 'NestJS', 'Next.js API', 'Prisma', 'PostgreSQL', 'Supabase', 'OpenAI API'],
      },
      {
        name: 'Ops',
        nameKo: '배포, 운영',
        items: ['AWS (S3)', 'PM2, Nginx 배포', 'GitHub Actions', 'Vercel', 'Docker'],
      },
    ],
  },

  trust: {
    header: {
      eyebrow: 'Track Record',
      title: '확인할 수 있는 기록',
      description: '회사와 외주에서 해 온 일을 숫자와 링크로 정리했습니다.',
    },
    metrics: [
      {
        kind: 'number',
        value: '1',
        unit: '인 전담',
        label: '기획 협의부터 화면, 서버, 관리자 페이지까지',
        note: '기업 홈페이지 v1, v2',
        noteTarget: { type: 'case', slug: 'company-homepage-recruit' },
      },
      {
        kind: 'text',
        value: '운영 중',
        label: '지금도 라이브로 운영되는 사이트',
        note: 'biblesforkorea.org',
        noteTarget: { type: 'external', url: 'https://www.biblesforkorea.org' },
      },
      {
        kind: 'text',
        value: '한/영/라오스어',
        label: '다국어 사이트와 업무용 웹앱 경험',
        note: '기업 홈페이지(한/영), 국방 전시(한/영), 커피 ERP(한/라오스어)',
      },
    ],
    cards: [
      {
        title: '공공기관 민원관리(VOC) 시스템',
        body: 'SI 기업의 10명 이상 개발팀에서 프론트엔드 개발자로 참여했습니다.',
      },
      {
        title: "온라인 검사 '이어하기' 개선",
        body: '검사 중 새로고침, 재접속해도 이어서 진행하는 기능을 동료와 함께 구현했고, 이후 개선 작업에 참여했습니다.',
      },
      {
        title: '기업 홈페이지 1인 구축, 개편',
        body: '기획 협의부터 프론트, 백엔드, 관리자까지 첫 버전(v1)을 혼자 만들었고, v2 전면 개편까지 혼자 맡아 운영 중입니다.',
      },
    ],
  },

  contact: {
    eyebrow: 'CONTACT',
    titleLines: ['어떤 사이트가 필요하신지,', '편하게 말씀해 주세요'],
    body: '아직 정리가 안 되어 있어도 괜찮습니다. 만들고 싶은 것을 한두 줄로 보내 주시면, 필요한 기능과 일정을 같이 정리해 드립니다.',
    button: { label: '상담 요청하기', target: mailTarget, variant: 'primary', arrow: true },
    rows: [
      // Figma shows a different address here. The brief fixes the public email.
      { label: '이메일', value: site.contact.email, target: mailTarget },
      {
        label: 'GitHub',
        value: site.contact.githubDisplay,
        target: { type: 'external', url: site.contact.githubUrl },
      },
      { label: '응답 시간', value: '09:00 ~ 20:00', target: null, muted: true },
      // TODO: Kmong row ("크몽") is hidden until site.contact.kmongUrl is set.
    ],
  },
};
