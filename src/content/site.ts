import type { SiteContent, Target } from './types';

const SITE_URL = 'https://6810779s.github.io/outsource-portfolio/';

export const site: SiteContent = {
  brand: {
    // Brief: header logo text is EUN STUDIO (Figma shows "장은희").
    name: 'EUN STUDIO',
    tagline: 'Web Developer',
  },
  person: {
    name: '장은희',
    nameEn: 'Ryn',
    role: '기획부터 배포까지 전담하는 프리랜서 개발자',
  },
  contact: {
    // Brief rule 5. The Figma contact card shows another address; never use it.
    email: 'eunstudio.help@gmail.com',
    mailSubject: '[외주 문의] ',
    githubUrl: 'https://github.com/6810779s',
    githubDisplay: 'github.com/6810779s',
    // TODO: Kmong service URL (Figma row 14:900 / 16:493 is hidden). Keep null to hide.
    kmongUrl: null,
  },
  nav: {
    items: [
      { label: '작업 사례', target: { type: 'section', id: 'work' } },
      { label: '진행 과정', target: { type: 'section', id: 'process' } },
      { label: '서비스', target: { type: 'section', id: 'services' } },
      { label: '문의', target: { type: 'section', id: 'contact' } },
    ],
    cta: {
      label: '상담 요청하기',
      mobileLabel: '문의',
      target: { type: 'section', id: 'contact' },
      variant: 'primary',
      arrow: false,
    },
  },
  footer: {
    // Lead decision. Figma original: "© 2026 장은희 | 프론트엔드 중심 풀스택 개발자". Role wording changed by the user 2026-12-11.
    copyright: '© 2026 EUN STUDIO',
  },
  seo: {
    title: 'EUN STUDIO | 홈페이지, 관리자 페이지 제작 외주 장은희',
    description:
      '소상공인, 단체, 스타트업을 위한 홈페이지와 관리자 페이지. 기획부터 디자인 시안, 개발, 배포까지 혼자 맡는 프리랜서 장은희가 PC, 모바일 화면과 직접 글, 사진을 바꿀 수 있는 관리자 페이지까지 만들고, 오픈 후 수정도 맡습니다.',
    canonical: SITE_URL,
    siteName: 'EUN STUDIO',
    locale: 'ko_KR',
    lang: 'ko',
    themeColor: '#fafaf9',
    ogImage: `${SITE_URL}og-image.png`,
    ogImageAlt: 'EUN STUDIO | 홈페이지부터 관리자 페이지까지, 한 사람이 끝까지 만듭니다',
    ogImageWidth: 1200,
    ogImageHeight: 630,
  },
};

export const SITE_ORIGIN_URL = SITE_URL;

/** Contact target used by every "상담" button that should open mail directly. */
export const mailTarget: Target = {
  type: 'mailto',
  email: site.contact.email,
  subject: site.contact.mailSubject,
};

/** `mailto:` href with an encoded subject (spaces and brackets survive all mail apps). */
export function mailtoHref(email: string, subject?: string): string {
  return subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;
}

/** Absolute canonical URL for a case page. Trailing slash matches the prerendered work/<slug>/index.html (see docs/seo.md). */
export function caseCanonical(slug: string): string {
  return `${SITE_URL}work/${slug}/`;
}
