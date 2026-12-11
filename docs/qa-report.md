# QA report (live site, 2026-12-11)

- Repo: https://github.com/6810779s/outsource-portfolio (public)
- Site: https://6810779s.github.io/outsource-portfolio/
- Deploy: `.github/workflows/deploy.yml` (push to main + manual). Build and deploy both pass. The prerender step is plain Node (`react-dom/server`), so CI needs no browser.

## Pre-push safety sweep
`git grep -niE` over every commit (`git rev-list --all`), plus commit messages and file names, for the brief's forbidden words, `gmail`, `.env`, `token`, `secret`, `password` and key patterns (`ghp_`, `AKIA`, `AIza`, `-----BEGIN`, `sk-`).
- Forbidden words: none.
- `gmail`: only in `docs/design-spec.md`, as a note that the Figma address is not used. No address is written anywhere.
- `token`/`.env`/`secret`/`password`: only design tokens, `import.meta.env.BASE_URL`, `.gitignore` entries and the workflow's `id-token: write`. No secrets and no `.env` or `.pem` files are tracked.
- The only email address in the repo and in commit metadata is `6810779s@naver.com`.

## Routes (Playwright, chromium, 1440 x 900)
| URL | HTTP | Result |
|---|---|---|
| `/` | 200 | OK, no console errors, no 4xx requests |
| `/work/bfk-homepage-cms/` | 200 | OK |
| `/work/company-homepage-recruit/` | 200 | OK |
| `/work/coffee-farm-erp/` | 200 | OK |
| `/work/kodex-online-expo/` | 200 | OK |
| `/work/care-admin-console/` | 200 | OK |
| `/work/team-balancer/` | 200 | OK |
| `/work/does-not-exist/`, `/nope/xyz` | 404 (expected) | The 404.html fallback restores the URL and shows `페이지를 찾을 수 없습니다`. The only console error is the 404 document itself. |

- `robots.txt`, `sitemap.xml`, `og-image.png`, `favicon.svg` all answer 200.
- Anchors: header links now render as `/outsource-portfolio/#work` etc. (fixed in this round, see below). `#work`, `#process` and `#services` scroll to the top of their section (top ~24px). `#contact` is the last section, so the page stops at the bottom (top 225px). This works from a case page too (`/work/team-balancer/` → `/#contact`) and on direct load of `/#services`.
- No horizontal overflow at 375, 768 or 1440 (`scrollWidth` equals viewport width).

## Lighthouse 12 (live, Playwright chromium, headless)
| URL | Mode | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 99 | 100 | 100 | 100 | 1.4 s | 1.7 s | 80 ms | 0 |
| `/` | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0.4 s | 0 ms | 0.001 |
| `/work/bfk-homepage-cms/` | mobile | 100 | 100 | 100 | 100 | 1.4 s | 1.7 s | 40 ms | 0 |
| `/work/kodex-online-expo/` | mobile | 100 | 100 | 100 | 100 | 1.4 s | 1.5 s | 0 ms | 0.017 |

Every weighted audit passed (none below 0.9).

## Screenshots versus Figma
Full-page shots at 375, 768 and 1440 for `/`, Case 01 and Case 04 are in `docs/qa-shots/live/`. They were compared with `docs/figma-shots/`.

The Overview hero, metrics, work bento, stack, trust and contact sections, and the Case 01 cover, overview table and PSR cards match Figma in layout, copy and color. The 768 and 375 layouts follow spec section 4, and nothing is broken.

These differences are intended or already recorded:
- The brand reads `EUN STUDIO` instead of `장은희`, in the header and footer (brief).
- The Contact email is `6810779s@naver.com`. In Figma the value is hidden or different (brief rule 5).
- The Case 01 `[확인 필요]` dashed tag and the dashed `Need Check` boxes over the Case 02 and 05 images are not shown (spec section 6). The company name in the Case 02 image is blurred in the asset.
- The case pages have the site header and footer, and Case 04 to 06 styles are unified with Case 01 to 03 (decisions.md).

These differences are minor and were left as they are:
- Process cards: in Figma the deliverable box puts `산출물` and its value side by side, and the box sits right under the text. The site stacks the label over the value and aligns the boxes to the card bottom.
- Services cards: Figma breaks some descriptions by hand (for example `한 페이지,` / `PC와 모바일 대응`). The site lets them wrap naturally. In row 2, the site aligns the price row of cards 05 and 06 with card 04, while in Figma it follows the text directly.
- Korean text renders slightly heavier and wider than the Figma export (Noto Sans KR loads after the load event, and Windows font rendering differs).

## Fix rounds
1. `fix: trailing slash in anchor link URLs` (pushed before the first deploy). The router `basename` now keeps the trailing slash of `BASE_URL`, so `/#contact` renders as `/outsource-portfolio/#contact`. Case links (`/outsource-portfolio/work/<slug>/`) did not change.

No other fixes were needed. All targets were met on the first live check.

## Remaining
- The Case 04 mobile CLS is 0.017 (the score is 100).
- The minor Figma differences listed above are left as they are.
