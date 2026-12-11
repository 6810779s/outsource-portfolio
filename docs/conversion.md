# Conversion review

Goal: someone who lands on the site contacts 장은희 about a web project. The only contact channel on the site is email (`6810779s@naver.com`), with GitHub as a proof link. Kmong is hidden until its URL is known.

Labels below are verbatim Figma text. "Recommendation" marks anything Figma does not define.

## 1. CTA map

### Overview

| # | Where | Label (Figma) | Style | Target | Notes |
|---|---|---|---|---|---|
| 1 | Nav, right (desktop) | `상담 요청하기` | Primary, no arrow | `#contact` | Mobile label `문의`. |
| 2 | Hero, first button | `프로젝트 상담하기 →` | Primary + arrow | `#contact` | |
| 3 | Hero, second button | `작업 사례 보기` | Secondary | `#work` | |
| 4 | Work, under the bento (CTA bar) | text `비슷한 사이트가 필요하신가요? 사례를 보고 편하게 물어보세요` + `프로젝트 상담하기 →` | Primary + arrow | `#contact` | |
| 5 | Work cards (6) | whole card | link | case page | Figma has no link; spec proposes whole-card `<a>`. |
| 6 | Contact card button | `상담 요청하기 →` | Primary + arrow | `mailto:` (below) | Desktop: bottom of the left column. Mobile: last item in the card, full width. |
| 7 | Contact rows | `이메일` value | link | `mailto:` (below) | |
| 8 | Contact rows | `GitHub` value `github.com/6810779s` | link, new tab | `https://github.com/6810779s` | |
| 9 | Trust metric 2 note | `biblesforkorea.org` | link, new tab | `https://www.biblesforkorea.org` | Spec suggestion. Proof link, not a CTA. |
| 10 | Trust metric 1 note | `기업 홈페이지 v1, v2` | link (recommendation) | Case 02 page | Recommendation: lets a reader jump from the claim to its evidence. Optional. |

Path to contact from anywhere on the Overview: at most one scroll or one click. Good. Buttons 1, 2 and 4 all land on the Contact section, where the email is visible and copyable, so visitors without a mail app are not stuck.

### Case pages (6)

| # | Where | Label | Target | Source |
|---|---|---|---|---|
| 1 | CTA block, end of page | per-case title + subtitle (in `cases.ts`) + `비슷한 프로젝트 상담하기 →` | Overview `#contact` (`/outsource-portfolio/#contact`) | Figma (same button on all 6). Spec link suggestion. |
| 2 | Top of page (header) | Reuse the Overview Nav: brand → `/`, anchors → `/#work` etc., right button `상담 요청하기` → `/#contact` | **Recommendation.** Figma case frames have no nav. Reusing the existing nav adds a contact button above the fold with no new copy. |
| 3 | Live link row | Case 01 `https://www.biblesforkorea.org`, Case 06 `naejeon-team-balancer.vercel.app` | external, new tab | Figma. |
| 4 | Below the CTA block | Footer `© 2026 EUN STUDIO` | none | Recommendation: same footer as Overview. |

Not recommended: a back link such as `← 작업 사례로` (not in Figma; the spec says its wording needs the lead's call). The brand link and the `작업 사례` nav anchor already do this.

Recommendation, low effort: the case CTA button could open mail directly with the case name in the subject (`[외주 문의] 커피 농가 관리 ERP`). It saves one step and tells 장은희 which case the lead came from. Trade-off: visitors without a desktop mail app get nothing, and they do not see the email address. Keep the Figma target (`#contact`) unless the lead prefers this.

## 2. Contact path

- Email: `6810779s@naver.com` (brief rule 5; the Figma card shows another address, which is not used anywhere).
- mailto with prefilled subject:
  `mailto:6810779s@naver.com?subject=%5B%EC%99%B8%EC%A3%BC%20%EB%AC%B8%EC%9D%98%5D%20`
  = subject `[외주 문의] ` with the trailing space, so the sender types the project after it. Build it with `mailtoHref(site.contact.email, site.contact.mailSubject)` from `src/content/site.ts`; do not hand-write the encoded string.
- No body template: Figma has no wording for one, and the Contact body copy already tells people what to send (`만들고 싶은 것을 한두 줄로`).
- GitHub: `https://github.com/6810779s`, `target="_blank" rel="noopener noreferrer"`.
- Kmong: `site.contact.kmongUrl = null`, row not rendered (Figma row is hidden too).
- Response hours row `응답 시간 09:00 ~ 20:00` is shown as Figma has it (muted). No link.

Implementation notes for Engineer A
- Render the email row value as selectable text inside the link so it can be copied.
- `mailto:` and external links: no `target="_blank"` on `mailto:`.
- Anchor scroll: `#contact` must work from a case page (navigate to `/` then scroll). With `BrowserRouter`, use `<Link to={{ pathname: '/', hash: '#contact' }}>` and scroll to the hash after render; `ScrollToTop` must not override a hash.

## 3. Link target check (2026-12-11)

| Target | Used by | Result |
|---|---|---|
| `https://www.biblesforkorea.org` | Case 01 live link, Trust metric 2 note | 200 |
| `https://naejeon-team-balancer.vercel.app` | Case 06 live link | 200 |
| `https://github.com/6810779s` | Contact row | 200 |
| `mailto:6810779s@naver.com?subject=…` | Contact button, email row | format checked; encoded subject decodes to `[외주 문의] ` |
| `#work`, `#process`, `#services`, `#stack`, `#trust`, `#contact` | Nav, hero, bento CTA, case CTA | Section ids must exist in the Overview page (spec 1, "권장 앵커 id"). Verify in QA. |
| `cases/<slug>/` x 6 | Work cards | Routes must exist; see `docs/seo.md` 2 about serving them with status 200. |
| `https://6810779s.github.io/outsource-portfolio/` | canonical, OG | 404 today (not deployed yet). Recheck after the first deploy. |

Not links on purpose: Case 02 `비공개 (고객사 요청)`, Case 03, 04, 05 live link rows, all BrowserFrame URL bars (decoration only, never clickable; several are `example.com` or local labels).

## 4. Findings

1. **Contact has a single channel.** With Kmong hidden, email is the only way in. Fine for launch; add Kmong as soon as the URL exists (it gives buyers payment protection, which some first-time clients want).
2. **Case pages have no contact path until the very end.** The CTA block sits after Tech points, a long scroll. The recommended nav reuse (above) fixes this without new copy.
3. **Case deep links risk a 404 status** on GitHub Pages and lose link previews (`docs/seo.md` 2). This hurts shared links in KakaoTalk, which is where Korean small-business clients are most likely to pass the site around.
4. **Price is visible and concrete** (open-sale prices with struck regular prices, durations). Good for conversion; the Service Note covers custom work with `상담 후 견적`.
5. **Trust claims link to evidence** only in one place (`biblesforkorea.org`). Linking `기업 홈페이지 v1, v2` to Case 02 is a cheap win (recommendation 10).
6. **No testimonials** by decision. The Trust section and case footnotes (`근거: …`) carry credibility instead; keep the footnotes visible.
