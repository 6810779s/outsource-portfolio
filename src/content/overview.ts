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
        // User confirmed 2026-12-11: graduated from Peking University.
        kind: 'text',
        value: '베이징대',
        label: '졸업',
        note: '베이징대학교(北京大学)',
      },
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
    ],
  },

  work: {
    header: {
      eyebrow: 'Selected Work',
      title: '대표 작업',
      description: '기획부터 화면, 서버, 배포까지 풀스택으로 맡은 작업 중 일부입니다. 이 밖에도 공개하기 어려운 회사, 고객사 프로젝트를 포함해 더 많은 작업을 진행했습니다.',
    },
    cards: [
      {
        slug: 'bfk-homepage-cms',
        category: '홈페이지, CMS',
        title: '비영리 단체 홈페이지, CMS',
        description: '운영진이 직접 글을 올리는 홈페이지를 혼자 만들었습니다',
        metaLeft: '2022.10–2025.01 | 운영 중',
        metaRight: '외주 | 1인 풀스택',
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
        metaRight: '외주 | 풀스택 전담',
        image: { ...images.case04CoverDesktop, alt: '온라인 국방 전시 사이트 화면' },
        size: 'M',
        desktopOrder: 2,
        mobileOrder: 4,
      },
      {
        slug: 'coffee-farm-erp',
        category: '업무용 웹앱',
        title: '커피 농가 관리 ERP',
        description: '농부, 면장, 나무 거래 등록 화면부터 서버 연동까지 담당',
        metaLeft: '2025.03–07',
        metaRight: '외주 | 풀스택 (2인 협업)',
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
        description: '기관 관리자 웹과 AI 돌봄 리포트 서버를 함께 개발',
        metaLeft: '2025.09–12',
        metaRight: '회사 | 풀스택',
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
        deliverable: '범위 정리표 | 견적서',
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
        deliverable: '사용 안내 | 오픈 후 수정 지원 | 무상 기간 1개월',
      },
    ],
  },

  services: {
    header: {
      eyebrow: 'Services',
      title: '이런 작업을 맡습니다',
      description: '작은 랜딩 페이지부터 직원이 매일 쓰는 업무 화면까지 만듭니다.',
    },
    // Open sale: first 10 projects with a review, ends 2027-03-31 (user decisions 2026-12-11). Lower `remaining` by 1
    // for each signed project (site and Kmong share the 10 slots); set it to 0 after 2027-03-31.
    // At 0 the site shows regular prices only.
    promo: { total: 10, remaining: 10 },
    promoNote: '오픈 특가는 작업 후 솔직한 후기를 남겨 주시는 조건이며, 2027년 3월 31일까지 선착순 10건이 차면 더 일찍 끝납니다.',
    items: [
      {
        number: '01',
        title: '랜딩 페이지',
        description: '서비스, 이벤트를 소개하는 한 페이지(구역 6개 이내), 신청 폼 추가 가능',
        regularPrice: '30만 원',
        salePrice: '20만 원부터',
        duration: '| 약 3일',
        related: '관련 사례: 모집, 신청 서비스',
        regularPriceText: '30만 원부터 | 약 3일',
      },
      {
        number: '02',
        title: '반응형 홈페이지',
        description: '5페이지 내외의 회사, 단체 홈페이지와 검색 노출 기본 설정',
        regularPrice: '50만 원',
        salePrice: '35만 원부터',
        duration: '| 약 1주',
        related: '관련 사례: 기업 홈페이지',
        regularPriceText: '50만 원부터 | 약 1주',
      },
      {
        number: '03',
        title: '관리자 페이지',
        description: '글, 사진, 공지를 개발자 없이 직접 올리고 고치는 화면',
        regularPrice: '50만 원',
        salePrice: '35만 원부터',
        duration: '| 약 1주',
        related: '관련 사례: 기업 홈페이지, 돌봄 콘솔',
        regularPriceText: '50만 원부터 | 약 1주',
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
        related: '관련 사례: 기업 홈페이지',
        regularPriceText: '20만 원부터 | 약 2일',
      },
      {
        number: '06',
        title: '유지보수',
        description: '오픈 후 문구, 이미지 수정과 오류 대응, 필요할 때 건 단위로 진행',
        regularPrice: '건당 3만 원',
        salePrice: '건당 2만 원부터',
        duration: '| 요청 후 1~2일 내 반영',
        regularPriceText: '건당 3만 원부터 | 요청 후 1~2일 내 반영',
      },
    ],
    design: {
      title: '디자인 시안도 함께 드립니다',
      body: '따로 디자이너가 없어도 시작하실 수 있습니다. 참고하실 사이트를 바탕으로 깔끔한 기본 디자인 시안을 먼저 보여드리고, 확인을 받은 뒤 개발합니다. 다만 브랜딩이나 일러스트처럼 전문 디자인이 필요하거나 시안 스타일이 원하시는 방향과 맞지 않으면, 디자이너는 따로 구해 주셔야 합니다. 디자이너가 만든 시안(Figma 등)이 있으면 그대로 개발합니다.',
    },
    note: '기간은 자료를 받은 날부터 계산합니다. 예약, 결제, 회원 기능이나 업무용 웹앱 같은 맞춤 개발은 상담 후 견적을 드립니다.',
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
