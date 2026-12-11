# Content TODO

Every open value in the content files. Nothing here is shown on the site until it is filled in and confirmed; the UI hides `null` values, and the [확인 필요] items are kept only as `// TODO:` comments.

## A. Values to fill in (null or missing in code)

| # | File | Field | What is needed | Where it would appear |
|---|---|---|---|---|
| 1 | `src/content/site.ts` | `contact.kmongUrl` | Kmong service page URL | Overview Contact card, a `크몽` row under GitHub (Figma 14:900 / 16:493, hidden now). Also a candidate for `docs/conversion.md` CTA map. |

## B. Figma [확인 필요] tags (visible in Figma, never shown on the site)

Each one is a `// TODO:` comment next to the field in the file listed. To publish one, confirm the fact, then add it as text (for example to the RESULT body or as a tag) and remove the TODO.

| # | File | Field | Figma node | Figma text | What is needed | Where it would appear |
|---|---|---|---|---|---|---|
| 2 | `src/content/cases.ts` | case01 `overview` 팀 구성 row | 14:101 | `프론트엔드 1인 담당 (서버, 호스팅은 별도)` | Who built and ran the server (API) and hosting. If not 장은희, the role wording `1인 개발` may need to change too. | Case 01 Overview table, under 팀 구성 |
| 3 | `src/content/cases.ts` | case02 `result` | 14:425 | `지원서 접수 몇 백 건` | Real number of applications received | Case 02 RESULT card |
| 4 | `src/content/cases.ts` | case03 `result` | 14:709 | `농부들이 실제로 잘 사용 중` | Confirmation of real use (user count, launch date) | Case 03 RESULT card |
| 5 | `src/content/cases.ts` | case04 `result` | 25:384 | `여러 방산업체 추가 계약으로 이어졌다고 전해 들음` | Client confirmation (hearsay now) | Case 04 RESULT card |
| 6 | `src/content/cases.ts` | case05 `result` | 25:390 | `현재 사용 중, 2개 기관에서 활용 중 (추정치, 확인 후 조정)` | Launch status and number of institutions | Case 05 RESULT card |
| 7 | `src/content/cases.ts` | case06 `result` | 25:400 | `가입자 약 470명` | Current member count | Case 06 RESULT card |

## C. Figma [확인 필요] items already hidden in Figma (nothing in code)

| # | Figma node | What | Status |
|---|---|---|---|
| 8 | 74:359, 74:361, 74:363 / 75:372, 75:374, 75:376 | Pills over the 3 hero metrics (`3년+`, `2년+`, `4건`) | Metrics are shown (Figma shows them; user confirmed company count and outsourcing list on 2026-12-10). The pills stay hidden. Exact employment dates are still open in `work/copy/_todo.md` A6. |
| 9 | 74:365 to 74:376 / 75:378 to 75:389 | `Price / 정상가` variants and `Need Check / 가격, 기간` | Sale prices are shown as in Figma. The regular-price variant is stored as `regularPriceText` in `overview.ts`, not rendered. |
| 10 | 14:71 | Case 01 cover 4th tag `Tag/[확인 필요]` | Hidden; not in `tags`. |
| 11 | 14:145 | Case 01 RESULT `Tag/[확인 필요]` | Hidden; noted as TODO on case01 `result` (visitor / download numbers, official open date). |
| 12 | 74:428 / 75:421 | Testimonials section | Not built (no testimonials by decision). |

## D. Shown as Figma has them, worth a final check by the user

These are visible Figma text (source 1), so they are on the site. Older notes marked them [확인 필요]; the Figma text has since been set.

| # | File | Field | Shown value | Older note |
|---|---|---|---|---|
| 13 | `overview.ts` | `process.steps[4].deliverable` | `… (무상 기간 1개월)` | `work/copy/overview.md` had `무상 기간 [확인 필요]` |
| 14 | `overview.ts` | `contact.rows` 응답 시간 | `09:00 ~ 20:00` | fix-log #18 had `[확인 필요]` |
| 15 | `overview.ts` | `work.cards` Case 02 `metaLeft` | `2025.07–2026.04 \| 운영 중` | Case 02 page says the period runs to 2026.07 (v2). Figma card and page differ; both kept verbatim. |
| 16 | `overview.ts` | `trust.cards[0].body` | `SI 기업의 10명 이상 개발팀…` | fix-log #23 tag `[확인 필요] 팀 인원` |

## E. Decisions recorded (not TODO, for reference)

- Footer is `© 2026 EUN STUDIO` (lead). Figma: `© 2026 장은희 | 프론트엔드 중심 풀스택 개발자`.
- Header brand `EUN STUDIO` replaces Figma `장은희`.
- Contact email is `eunstudio.help@gmail.com` (set by the user on 2026-12-11).
- No `2026년 12월 기준` next to prices (not in Figma Overview).

## F. Open sale (오픈 특가) upkeep

- `src/content/overview.ts` → `services.promo.remaining`: lower it by 1 each time a sale-price project is signed (start 10, first come first served, review condition). The hero link and the Services tag show `남은 자리 N건`.
- At `remaining: 0` the promo tag and hero link disappear and every card shows the regular price only (`30만 원부터`). No other edit is needed.
- The sale ends 2027-03-31: set `remaining` to 0 after that date. Kmong uses the same 10 slots, so count Kmong orders too.
- No VAT is charged (the user is not a registered business); shown prices are final.
