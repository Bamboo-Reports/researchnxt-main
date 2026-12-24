# Redirect proposal, WordPress to Next

Review sheet for the old URLs in `hosted-routes.md` that had no redirect in
`src/config/redirects.mjs`.

**Status: complete apart from the three terms pages.** 39 of the rows in this
sheet are live in the redirect map, which now carries 210 rules in total; the
rest of the sheet is deliberately left to 404.

## Where things stand

| | Count |
|---|---:|
| Canonical old URLs in `hosted-routes.md` | 496 |
| Redirected in `src/config/redirects.mjs` | 207 |
| Left to 404 on your instruction, including the 191 archives | 262 |
| Download pages, excluded from this sheet at the start | 22 |
| Query-string URLs that need no rule, section 15 | 2 |
| **Still open, the three terms pages in section 1** | **3** |

### Interviews are fully covered, checked 2026-09-18

All 111 interview pages on the new site have a legacy URL redirecting to them,
and all 116 legacy interview URLs land on their own interview page rather than a
library index. They arrived from seven WordPress prefixes (`/experts-view/`,
`/martech/`, `/interviews/`, `/campaign-management/`, `/guide-to-ai/`,
`/customer-experience/`, `/cloud-computing/`). The count differs because five
are the Qatar and Arabic duplicates in section 4.

The only interview content not on the new site is `/sf-ai/sf-ai-interview`,
dropped with the rest of the Salesforce programme in section 9. Nothing else in
this sheet is a lost interview.

Legend for the last column:

- **Done** means the rule is live in `src/config/redirects.mjs`. These were the "Safe" rows, the old page and the new page being the same content. Nothing left to do on them.
- **Dropped** means you decided the URL should be left to 404. No rule, deliberately.
- **Judgment** means there is a reasonable nearest page but it is not the same content.
- **Decide** means there is no equivalent on the new site at all, and the proposal is my suggestion only.

---

## 1. Core pages and solutions (14)

| Old URL | Proposed destination | |
|---|---|---|
| `/account-intelligence` | `/solutions/account-intelligence` | Done |
| `/prospect-database` | `/solutions/account-intelligence` | Done. Prospect Database was retired as a solution, so it lands on Account Intelligence. |
| `/research-based-marketing` | `/solutions/research-based-marketing` | Done |
| `/insights` | `/resources/insights` | Done |
| `/events` | `/resources/events` | Done |
| `/experts-view` | `/resources/experts-view` | Done |
| `/success-stories` | `/resources/success-stories` | Done |
| `/research-report` | `/resources/reports-whitepapers` | Done |
| `/solutions` | `/solutions/account-intelligence` | Done. No `/solutions` index exists, so the index lands on the first solution. |
| `/pd-datasheet-download` | `/solutions/account-intelligence` | Done. Prospect Database was retired. |
| `/solutions/prospect-database` | `/solutions/account-intelligence` | Done. The retired solution page. |
| `/thank-you-for-early-access-req` | *(none)* | **Dropped** on your instruction, left to 404. |
| `/survey-terms`, `/survey-terms-conditions` | *(none)* | Decide. Already flagged in `src/config/redirects.mjs`: the terms pages were pulled, so there is no honest target. Leaving them to 404 is the current position. |
| `/raffle-terms-conditions` | *(none)* | Decide. Same as above, Zoho Qatar raffle terms. |

## 2. Report and microsite landings (14)

| Old URL | Proposed destination | |
|---|---|---|
| `/microsite/implementer-guide-to-ai` | `/resources/reports-whitepapers/implementors-guide-to-ai` | Done |
| `/microsite/unlocking-the-power-of-unified-cx` | `/resources/reports-whitepapers/unlocking-the-power-unified-cx` | Done |
| `/microsite/unlocking-the-power-of-unified-cx-qa` | `/resources/reports-whitepapers/unlocking-the-power-unified-cx` | Done. Qatar language variant. |
| `/microsite/navigating-corporate-commute-for-gccs-in-india` | `/resources/reports-whitepapers/navigating-corporate-commute-for-gccs-in-india` | Done |
| `/microsite/business-strategy-2021` | `/resources/reports-whitepapers/south-east-asia-response-guide` | Done |
| `/microsite/cloud-computing-trends-in-india-2021` | `/resources/reports-whitepapers/cloud-computing-new-normal-beyond` | Done |
| `/microsite/evolution-of-automation-and-campaign-management` | `/resources/reports-whitepapers/automation-campaign-management` | Done |
| `/microsite/automation-campaign-management-for-functional-experts` | `/resources/reports-whitepapers/automation-campaign-management` | Done |
| `/research-report/ai-led-personalization-2020` | `/resources/reports-whitepapers/ai-led-personalization` | Done |
| `/research-report/content-marketing-done-right-trends-and-best-practices-report-2` | `/resources/reports-whitepapers/content-marketing-done-right` | Done. Duplicate of the `-report` URL already redirected. |
| `/research-report/corporate-gifting-trends-report-india-2019` | `/resources/reports-whitepapers/corporate-gifting-trends-india-2019` | Done |
| `/microsite/implementers-guide-survey-and-interview-participants` | *(none)* | **Dropped** on your instruction, left to 404. |
| `/microsite/implementers-guide-survey-and-interview-participants-mfg` | *(none)* | **Dropped** on your instruction, left to 404. |
| `/microsite/four-waves-of-ai` | `/resources/insights/implementors-guide-to-ai/the-four-waves-of-ai-a-ready-guide-for-business-leaders` | Done |

## 3. Sector editions of the Implementor's Guide (3)

Each of these was a sector microsite. The nearest live page is the matching
sector article under Insights.

| Old URL | Proposed destination | |
|---|---|---|
| `/microsite/navigating-bfsi-strategy-in-the-age-of-ai` | `/resources/insights/implementors-guide-to-ai/finance-leaders-transition-from-caution-to-customer-centric-scale` | Done. See the note below on the source URL. |
| `/microsite/navigating-manufacturing-strategy-in-the-age-of-ai` | `/resources/insights/implementors-guide-to-ai/manufacturing-automotive-energy-leaders-move-from-pilots-to-scale` | Done |
| `/microsite/scaling-consumer-brands-with-ai-for-consumer-goods-leaders` | `/resources/insights/implementors-guide-to-ai/retail-consumer-goods-leaders-shift-from-experiments-to-loyalty-led-scale` | Done |

Two notes on how your instructions for this section were read:

1. The BFSI row arrived with the Four Waves article as its source rather than
   `/microsite/navigating-bfsi-strategy-in-the-age-of-ai`. Taken literally it
   would have redirected a live article away to another live article, and would
   have broken the Four Waves destination approved one line earlier, so it was
   read as the BFSI microsite row. Say the word if that was not the intent.
2. Two destinations were given as absolute `https://researchnxt.com/...` URLs.
   They went in as site-relative paths, which is what the rest of the map uses.
   An absolute researchnxt.com destination would bounce anyone testing on the
   Hostinger staging host back to the live WordPress site.

## 4. Duplicate and language variants of pages already ported (7)

These are the second copy of an article that is already live, either a Qatar or
Arabic variant or a WordPress duplicate.

| Old URL | Proposed destination | |
|---|---|---|
| `/customer-experience/unified-customer-experience-the-next-frontier-for-businesses-in-qatar-qa` | `/resources/insights/unlocking-the-power-unified-cx/unified-customer-experience-the-next-frontier-for-businesses-in-qatar` | Done |
| `/customer-experience/bridging-cultures-and-redefining-customer-experience-across-mea-with-zoho-ar` | `/resources/experts-view/unlocking-the-power-unified-cx/vaishnavi-soundarrajan` | Done |
| `/customer-experience/empowering-startups-with-unified-cx-insights-from-a-seasoned-innovator-in-the-middle-east-ar` | `/resources/experts-view/unlocking-the-power-unified-cx/mohamed-rabie` | Done |
| `/customer-experience/customer-centric-growth-how-mbk-holding-combines-innovation-and-strategy-to-elevate-cx-qa` | `/resources/experts-view/unlocking-the-power-unified-cx/ahmed-badr` | Done |
| `/customer-experience/transforming-healthcare-with-technology-insights-from-marble-medical-hospitals-it-manager-qa` | `/resources/experts-view/unlocking-the-power-unified-cx/asish-chathanath` | Done |
| `/bambooreports/2024-outlook-on-maturing-digital-cx-and-the-role-of-indian-gccs-copy` | `/resources/insights/transforming-cx-through-gccs/indian-gccs-digital-cx-outlook-2024` | Done. WordPress "copy" duplicate. |
| `/blog/top-5-cloud-computing-trends-that-india-needs-to-know` | `/resources/insights/cloud-computing-new-normal-beyond/top-5-cloud-computing-trends` | Done. Same article, second prefix. |

## 5. Report announcements (2)

| Old URL | Proposed destination | |
|---|---|---|
| `/article/b2c-marketing-automation-report-india-2017-pre-release` | `/resources/reports-whitepapers/b2c-marketing-automation-india-2017` | Done |
| `/b2c-mas-report-india-2017/b2c-marketing-automation-report-india-2017-release` | `/resources/reports-whitepapers/b2c-marketing-automation-india-2017` | Done |

## 6. Not yet ported, real content (1)

| Old URL | Proposed destination | |
|---|---|---|
| `/guide-to-ai/unlocking-the-next-wave-of-growth-how-indian-businesses-are-winning-with-ai` | `/resources/insights/implementors-guide-to-ai/ai-is-the-future-and-the-future-is-now` | Done. Not ported; the programme's opening article answers it. |

## 7. Legacy 2016 to 2017 blog posts (5)

**Dropped on your instruction, left to 404.** These were WordPress template
content that shipped with the theme rather than published work, so there is
nothing to send a reader to.

`/blog/artificial-intelligence-you`, `/blog/game_of_drones`,
`/blog/predictive_healthcare`, `/blog/safer_airtravel`, `/blog/smart_farming`

## 8. Event pages with no equivalent (7)

| Old URL | Proposed destination | |
|---|---|---|
| `/microsite/h-1b-shock-the-gcc-advantage-bengaluru` | `/resources/events/bamboo-reports/h1b-shock-strategic-reset` | Done |
| `/blog/nasscom-india-leadership-forum-nilf-2017` | `/resources/events` | Done. NILF 2017 recap, the library only carries NTLF 2019. |
| `/blog/nasscom_martech_2016_with_researchnxt` | `/resources/events` | Done. MarTech 2016 recap, the library only carries Confluence 2017. |
| `/microsite/researchnxt-at-ntlf-2025` | `/resources/events` | Done. No NTLF 2025 page exists. |
| `/microsite/navigating-corporate-commute-for-gccs-in-india-roundtable-bengaluru` | *(none)* | **Dropped** on your instruction, left to 404. |
| `/microsite/data-driven-messaging-strategies-that-actually-work-bengaluru` | *(none)* | **Dropped** on your instruction, left to 404. |
| `/microsite/data-driven-messaging-strategies-that-actually-work-new-delhi` | *(none)* | **Dropped** on your instruction, left to 404. |

## 9. Salesforce programme (9)

**Dropped on your instruction, left to 404.** None of this programme was ported
and none of it has an equivalent.

`/sf-ai/sf-ai-interview`, `/sf-ai/sf-ai-posts`, `/survey/sf-ai-survey`,
`/microsite/sf-ai-webinar`, `/microsite/sf-report-download-page`,
`/microsite/trends-in-ai-for-crm`, `/microsite/trends-in-ai-for-crm-report`,
`/microsite/prompt-builder`, `/microsite/prompt-builder-guide`

## 10. Agentforce World Tour RSVP flow (21)

**Dropped on your instruction, left to 404.** The sign-up and confirmation steps
for a 2025 event that has been and gone.

`/microsite/agentforce-world-tour-mumbai`, `/microsite/salesforce-awt-rsvp`,
`/microsite/awt-rsvp-in-progress` and its eleven session variants
(`-data-session`, `-fins`, `-it-session`, `-keynote-session`,
`-leadership-in-the-age-of-ai`, `-mae`, `-marketing-session`, `-rcg`,
`-service-session`, `-the-future-of-work`), plus the seven
`/microsite/rsvp-confirmation-*` pages.

## 11. Survey landings, now closed (7)

**Dropped on your instruction, left to 404.** These collected responses for
reports that are now published. The forms are closed.

`/survey/implementers-guide-to-ai-survey`,
`/survey/navigating-corporate-commute-for-gccs-in-india-survey`,
`/survey/navigating-corporate-commute-for-gccs-in-india-survey-routematics`,
`/survey/state-of-unified-customer-experience-in-qatar-2024`,
`/survey/the-state-of-marketing-automation-and-campaign-management-survey-2024`,
`/microsite/thank-you-for-completing-our-survey-routematics`,
`/microsite/thank-you-for-completing-our-survey-routematics-edition`

## 12. Zoho Qatar raffle and promotion posts (20)

**Dropped on your instruction, left to 404.** Campaign posts for the Qatar
unified CX survey, including the AirPods raffle and its winner announcements, in
English, Qatar and Arabic variants. The interviews from that programme are
unaffected: they live under `/resources/experts-view/unlocking-the-power-unified-cx`
and are redirected from their `/customer-experience/` URLs, see section 4.

`/zoho-qatar/align-integrate-elevatewhats-your-path-to-unified-cx-success` (+ `-qa`),
`/zoho-qatar/be-part-of-qatars-customer-experience-revolution-win-apple-airpods` (+ `-qa`),
`/zoho-qatar/last-chance-to-win-apple-airpods-4-share-your-insights-today` (+ `-qa`, `-2`, `-2-qa`),
`/zoho-qatar/last-weeks-airpods-4-winner-could-you-be-next` (+ `-qa`),
`/zoho-qatar/share-your-customer-experience-experience-win-apple-airpods` (+ `-qa`),
`/zoho-qatar/your-opinion-matters-share-your-customer-experience-experience-today` (+ `-qa`, `-2`, `-2-qa`),
`/zoho-qatar/zq-raffle-draw-winner-alaa-ali-soliman` (+ `-en`),
`/zoho-qatar/zq-raffle-draw-winner-mohamed-rabie`,
`/zoho-qatar/zq-raffle-draw-winner-both`

## 13. Scaffolding and drafts (4)

**Dropped on your instruction, left to 404.** These four went in with the Safe
batch, pointing at `/` and `/resources/experts-view`, and were then pulled. None
was real content.

`/microsite/landing-page-rnxt`, `/microsite/z-ind-rt-draft`,
`/thank-you-page-demo`,
`/uncategorized/exclusive-interview-coming-soon-stay-stunned`

## 14. Archives, 191 URLs (64 category, 126 tag, 1 author)

**Dropped on your instruction, left to 404.** The three blanket rules pointing
`/category/*`, `/tag/*` and `/author/researchnxt` at `/resources/insights` were
proposed and declined. WordPress generated these automatically, and letting them
404 is normal practice after a migration.

## 15. No action needed (2)

`/?elementskit_template=header` and `/?elementskit_template=footer` are query
strings on the home page. They already resolve to `/` on the new site, so no
rule is required.

---

## Excluded on your instruction

The 21 `/sdm_downloads/*` pages and the `/sdm_downloads/` archive are left out
of this sheet.

## What is left

Only the three terms pages in section 1: `/survey-terms`,
`/survey-terms-conditions` and `/raffle-terms-conditions`. They have no honest
target while the terms content stays pulled, so they 404 today. That is a
content decision rather than a redirect one.

Every other URL in `hosted-routes.md` is either redirected or deliberately left
to 404, and each deliberate gap carries a NOTE comment in `src/config/redirects.mjs`
saying why, so the holes in those prefixes do not read as oversights later.
