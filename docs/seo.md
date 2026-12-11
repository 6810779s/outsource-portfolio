# SEO

Data source: `src/content/site.ts` (`site.seo`) and `src/content/cases.ts` (`case.seo`). Keep this document and those files in step.

- Site URL: `https://6810779s.github.io/outsource-portfolio/` (Vite `base: '/outsource-portfolio/'`)
- Router: `BrowserRouter` with `basename` plus `public/404.html` SPA fallback (see `src/main.tsx`). Case URL: `/outsource-portfolio/work/<slug>/`.
- Every title and description below is built from Figma text only (hero headline, audience line, intro, each case summary).

## 1. `index.html` `<head>` (Overview, also the default for every page)

```html
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>EUN STUDIO | 홈페이지, 관리자 페이지 제작 외주 장은희</title>
  <meta name="description" content="소상공인, 단체, 스타트업을 위한 홈페이지와 관리자 페이지. 화면과 서버를 함께 다루는 개발자 장은희가 PC, 모바일 화면과 직접 글, 사진을 바꿀 수 있는 관리자 페이지까지 만들고, 오픈 후 수정도 맡습니다." />
  <link rel="canonical" href="https://6810779s.github.io/outsource-portfolio/" />
  <meta name="theme-color" content="#fafaf9" />
  <meta name="author" content="장은희" />

  <!-- Icons: Vite prefixes these root paths with base at build time -->
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

  <!-- Open Graph -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="EUN STUDIO" />
  <meta property="og:locale" content="ko_KR" />
  <meta property="og:url" content="https://6810779s.github.io/outsource-portfolio/" />
  <meta property="og:title" content="EUN STUDIO | 홈페이지, 관리자 페이지 제작 외주 장은희" />
  <meta property="og:description" content="홈페이지부터 관리자 페이지까지, 한 사람이 끝까지 만듭니다. 소상공인, 단체, 스타트업을 위한 홈페이지와 관리자 페이지." />
  <meta property="og:image" content="https://6810779s.github.io/outsource-portfolio/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="EUN STUDIO | 홈페이지부터 관리자 페이지까지, 한 사람이 끝까지 만듭니다" />

  <!-- Twitter / X -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="EUN STUDIO | 홈페이지, 관리자 페이지 제작 외주 장은희" />
  <meta name="twitter:description" content="홈페이지부터 관리자 페이지까지, 한 사람이 끝까지 만듭니다. 소상공인, 단체, 스타트업을 위한 홈페이지와 관리자 페이지." />
  <meta name="twitter:image" content="https://6810779s.github.io/outsource-portfolio/og-image.png" />
  <meta name="twitter:image:alt" content="EUN STUDIO | 홈페이지부터 관리자 페이지까지, 한 사람이 끝까지 만듭니다" />
</head>
```

Notes
- `og:description` is shorter than the meta description on purpose: Kakao and Slack cut previews at about 80 characters, so it leads with the headline.
- `src/lib/useDocumentTitle.ts` falls back to `site.seo.title`, so the tab title on `/` matches the `<title>` above (done).
- Optional structured data (all values already public on the site):

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "장은희",
  "alternateName": "Ryn",
  "jobTitle": "프론트엔드 중심 풀스택 개발자",
  "url": "https://6810779s.github.io/outsource-portfolio/",
  "email": "mailto:eunstudio.help@gmail.com",
  "sameAs": ["https://github.com/6810779s"]
}
</script>
```

## 2. Case pages

Pattern: `<title>{case title} | EUN STUDIO</title>`, description = the Figma cover summary, canonical = `https://6810779s.github.io/outsource-portfolio/work/<slug>/`, `og:type` = `article`, `og:image` = the shared `og-image.png` (no per-case OG images exist; the cover JPGs are 16:10, not 1.91:1).

| slug | title | description |
|---|---|---|
| `bfk-homepage-cms` | Bibles for Korea 홈페이지, 블로그 \| EUN STUDIO | 운영진이 개발자 없이 직접 글과 자료를 올리는 비영리 단체 홈페이지를 혼자 만들고, 오픈 후 2025년까지 개선을 이어갔습니다. |
| `company-homepage-recruit` | 기업 홈페이지 \| 채용 지원 시스템 \| EUN STUDIO | 한/영 기업 홈페이지, 지원자가 직접 쓰는 채용 지원서, 담당자가 쓰는 관리자 페이지까지 첫 버전(v1) 구축부터 v2 전면 개편까지 기획 협의, 프론트, 백엔드를 혼자 맡았습니다. |
| `coffee-farm-erp` | 커피 농가 관리 ERP \| EUN STUDIO | 라오스 커피 농가의 농부, 면장, 나무 거래, 수매 기록을 한국 본사와 현지 직원이 함께 관리하는 업무용 웹입니다. |
| `kodex-online-expo` | 온라인 국방 전시회 \| EUN STUDIO | 국방 전시 자료와 부품, 기업 정보를 조건별로 찾아보는 한/영 전시 사이트의 화면을 약 4주 동안 전담했습니다. |
| `care-admin-console` | 돌봄 기관 관리자 콘솔 + AI 돌봄 리포트 \| EUN STUDIO | 요양 기관 관리자가 보호사 근태, 어르신 등록, 공지, 교육자료, AI 돌봄 리포트를 한곳에서 관리하는 웹 콘솔을 만들고, 리포트 서버 기능 일부를 함께 개발했습니다. |
| `team-balancer` | 내전 팀 밸런서 \| EUN STUDIO | 큰 게임 클랜이 카카오톡으로 하던 경기 모집, 신청, 팀 짜기, 공지를 웹 한 곳으로 옮긴 서비스를 기획부터 배포까지 혼자 만들었습니다. |

(`\|` in the table is a literal `|`.)

### Done: static HTML per case (`scripts/prerender-meta.mjs`)

`npm run build` runs `tsc -b && vite build && vite build --ssr src/entry-server.tsx … && node scripts/prerender-meta.mjs`. The script renders `/` and every case to static markup (hydrated in the browser), reads `cases` and `caseCanonical()` from `src/content/` through the SSR bundle, and writes `dist/work/<slug>/index.html` with the title, description, canonical, `og:type` (`article`), `og:url`, `og:title`, `og:description`, `twitter:title` and `twitter:description` of that case. Routes are `/work/<slug>/` (trailing slash, `casePath()` in `src/lib/target.ts`), the same URLs as the canonical and `public/sitemap.xml`. The `404.html` redirect only runs for paths that have no file, so it never touches these six URLs; `/work/<slug>` without the slash is redirected by GitHub Pages to the folder. The background below is kept for reference.

### Background: why a static HTML file per case

**Problem.** With `BrowserRouter` on GitHub Pages, `/outsource-portfolio/work/<slug>` has no file, so Pages serves `404.html` **with HTTP status 404**, which then redirects to `/?/work/<slug>`. Google does not index 404 responses, and Kakao, Slack and Facebook link previews do not run JavaScript, so every shared case link would show the Overview title and image (or nothing).

**Fix (recommended, small).** After `vite build`, copy `dist/index.html` to `dist/work/<slug>/index.html` for each slug and replace, in each copy: `<title>`, `meta[name=description]`, `link[rel=canonical]`, `og:url`, `og:title`, `og:description`, `og:type` (`article`), `twitter:title`, `twitter:description`. Pages then serves those URLs with status 200 and the right preview. Can be a ~30-line Vite plugin (`closeBundle` hook) that imports `cases` from `src/content/cases.ts`, or a `scripts/prerender-cases.mjs` run in `npm run build`. Links inside the site should point to `work/<slug>/` (trailing slash) so the canonical and the served file agree; `caseCanonical()` in `site.ts` already returns that form.

At runtime the case page should still set `document.title` and `meta[name=description]` from `case.seo` for in-app navigation.

If this step is not built, remove the six case URLs from `public/sitemap.xml` (a sitemap must not list URLs that answer 404).

## 3. Files in `public/`

| File | What | Notes |
|---|---|---|
| `og-image.png` | 1200 x 630 | Brand + Figma hero text only: `EUN STUDIO`, tag `프론트엔드 중심 풀스택 개발자`, headline 4 lines, audience line, and the Case 01 cover screenshot in a browser frame (`biblesforkorea.org`, as in the Figma hero). Tokens: bg `#fafaf9`, text `#18181b`, accent `#2563eb`, accent-soft `#eff6ff`. Fonts Noto Sans KR 700 and Inter 700 from `node_modules/@fontsource`. Rendered with headless Chrome from an HTML card. |
| `favicon.svg` | 32 x 32 viewBox | Accent `#2563eb` rounded square, white geometric "E" drawn as a path (no font dependency). |
| `apple-touch-icon.png` | 180 x 180 | Same "E", full-bleed accent square (iOS rounds the corners). |
| `robots.txt` | Allow all + sitemap URL | |
| `sitemap.xml` | Root + 6 case URLs (trailing slash) | Depends on the prerender step above. |

GitHub Pages note: a project site (`/outsource-portfolio/`) cannot serve the domain-root `/robots.txt`; crawlers read `https://6810779s.github.io/robots.txt`, which belongs to the user site repo (`6810779s.github.io`, if any). The file here is still useful because the sitemap is submitted directly in Search Console. Submit `https://6810779s.github.io/outsource-portfolio/sitemap.xml` there after the first deploy.

## 4. Checklist after deploy
- [ ] `curl -I https://6810779s.github.io/outsource-portfolio/work/bfk-homepage-cms/` returns 200, and its HTML `<title>` is the case title.
- [ ] Kakao link preview (developers.kakao.com sharing debugger) and the Facebook sharing debugger show `og-image.png` and the Korean title for `/` and one case URL.
- [ ] Lighthouse SEO 100 on `/` (lang, description, canonical, link text, image alt).
- [ ] Search Console: add the URL-prefix property `https://6810779s.github.io/outsource-portfolio/`, submit the sitemap.
