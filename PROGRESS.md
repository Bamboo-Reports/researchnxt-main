# Progress

Migration of researchnxt.com from WordPress + Elementor (Hostinger) to Next.js, now hosted on Hostinger (staging: lightgrey-weasel-803291.hostingersite.com); the earlier Netlify target and netlify.toml are legacy.

Last updated: 2026-12-24

Entries before December 2026 are in `docs/progress-archive.md`.

## Privacy and site basics, 2026-12-24

On branch `feat/privacy-and-site-basics`, from main after PR #18. Not merged or
deployed.

- Google Analytics is back, on user direction, behind an Accept/Reject banner
  (`src/components/consent/`, `src/lib/consent.ts`,
  `src/lib/google-analytics.ts`, `src/config/analytics.ts`). Property
  "researchnxt.com - GA4" (G-DKGKDF0VHH), which had received nothing since about
  10 September 2026. Nothing is requested from Google before Accept, and it runs
  only on the host researchnxt.com. The answer is kept in localStorage for 12
  months; "Cookie settings" in the footer reopens the banner, and rejecting
  there removes the `_ga` cookies. Advertising uses are always refused.
- The LinkedIn post (marketing automation roundtable) and the two SlideShare
  decks (HYSEA 2020, content marketing launch) load on click through
  `src/components/media/embed-gate.tsx`.
- The contact and application forms carry a line with their purpose and a link
  to the policy (`privacy-note.tsx`).
- `next.config.mjs`: security headers on every response, `X-Powered-By` off, and
  a permanent redirect from www.researchnxt.com to researchnxt.com.
- Added `public/favicon.ico` and `src/app/apple-icon.png`, both from
  `icon.svg`.
- Privacy policy revised in its own commit, a DRAFT needing the user's approval:
  form fields, job applications, services used and cookies. The effective date
  should be the day it goes live. It gives no retention period, and any other
  tool that receives the form data still has to be named.
- Open, in the GA admin: the property's public tag config has automatic
  collection of user-provided data (email, phone, address from forms) switched
  on. The policy does not cover it, so it should be switched off there before
  this deploys. Google Signals is also on there, but the site's tag refuses it.
- researchnxt.com already serves this Next.js site, on an older build that still
  has the Jotform iframes, whose captchas have been removed. Deploying main
  fixes that.
- Verified: lint and `npm run build` pass. On a local production server: the
  headers, the www redirect (the apex host does not redirect), both icons, the
  LinkedIn embed after a click, no SlideShare request before one, the contact
  form's note, and the banner's reject, accept, reopen and withdraw paths, on
  desktop and at phone width.
- Not verified: real data arriving in GA, which only the live host can show. No
  form was submitted. After deploying, accept the banner and check GA's Realtime
  report, moving between pages to see each one counted, and check that www
  redirects once and does not loop.

## Repository tidy-up, 2026-12-24

Merged to main in PR #18, one commit per step. Deploy not recorded. No
change to URLs, copy or design intended.

- Removed: the unused `hero-field.tsx` and `hero-questions.tsx` with their CSS,
  the `/design/*` preview pages and the two spotlight components only they used,
  the dead `.anim-wipe` and `.on-signal` CSS, the `gsap` dependency, 7 unused
  images (about 2.5 MB), and the root `cover/` and `sf-covers/` source files.
- `src/content/resources.ts` is now `src/content/resources/`: one module per
  report, plus `types.ts`, `cards.ts` (cards resolved from the other
  registries) and `index.ts` (registry, shelf, lookups). Imports of
  `@/content/resources` are unchanged.
- `src/lib/library-pager.ts` holds the paging the four library pages repeated.
- The report and event templates are now short pages over
  `src/components/report-landing/` and `src/components/event/`. The three copies
  of the event write-up renderer are one, `event-blocks.tsx`.
- The redirect map moved from `next.config.mjs` to `src/config/redirects.mjs`.
- `REDIRECTS-PROPOSAL.md`, `hosted-routes.md` and `h1b-roundtable.md` moved to
  `docs/`, and the image prompt notes from `public/` to `docs/image-prompts/`.
- Verified: `npm run lint` clean and `npm run build` passes, types included. The
  build was compared with one from before the branch: the markup of all 177
  prerendered pages is identical, the only 2 missing are the `/design` previews;
  all 212 redirects and the rewrite are identical; the compiled CSS lost only
  rules from the removed code.
- Also verified against a local `npm run start`, since the four paginated
  library pages render on request: every page of events, insights, reports and
  experts view lists each item exactly once with the right title and canonical;
  out-of-range and non-numeric page numbers clamp; paging one experts view
  section keeps the others. Checked from the returned HTML, not by eye.
- A `.next` folder from before this branch can fail the build's type check on
  the deleted `/design` pages. Deleting `.next/dev/types` fixes it.

## Jotform emails on the 19 report forms, 2026-12-24

Changed in Jotform on user direction, so already live on the current site too.

- Notification 1 now goes only to enquiry@researchnxt.com. Before: abhishekf@ on
  253070747406456, 253342944388466, 253343061174450, 251140437587458,
  243521499246462, 260490193043452 and 81703707306453; abm@ on 200151888635458,
  211602133570442, 83171595973469, 200331930902443 and 80661672684465; martech@
  on 90447985712467, 92538569205465 and 81703041906450; autor@ on
  252512579059463, 250201862296454 and 241762483249463; santosh@ on
  211600107593446.
- Autoresponder 1 uses the contact form's template: subject "Thanks for
  downloading <report>", sender Research NXT, reply-to enquiry@researchnxt.com,
  signed "The Research NXT team", with a button to the report. The titles are the
  site's own. The button link is a third copy of the delivery link, after the
  Jotform thank-you page and `src/content/download-forms/`.
- Fixed on the way: six forms (field `FNAME`) greeted with a literal
  "{firstName}"; 83171595973469 and 81703707306453 named the 2019 content
  marketing report; 251140437587458 said "downloading the I"; 200151888635458
  had no link to its report.
- Verified by reopening all 19 and comparing every setting. Not verified: a
  delivered email.

## Report downloads: one native form for all 19 Jotforms, 2026-12-24

Merged to main in PR #17. Deploy not recorded. Replaces every remaining Jotform iframe: 15 report, 24
insight, 111 expert interview and 1 event page. `jotform-embed.tsx` and its
skeleton CSS are deleted; no page embeds a Jotform any more.

- `src/components/forms/download-form.tsx` (client) renders whichever fields a
  form has. Settings per Jotform are in `src/content/download-forms/`: field
  names, required consent, consent wording, dropdowns and the delivery link.
  Pages pass `getDownloadForm(jotformId)`, which throws on an unknown id. A new
  report needs an entry there. The old placeholder form and its unused
  `submitLabel` and `consent` copy in `resources.ts` are gone.
- Each report keeps its own Jotform; only their emails changed (below). Consent
  wording is verbatim, including the Salesforce text's "and you that you have".
  Consent is optional on 8 of the 19, as it is on the Jotforms.
- Delivery links were read from each form's thank-you page. The site now opens
  them itself, so changing one in Jotform also means changing it here. 18 are
  PDFs on bambooreports.io; 200151888635458 opens the web report on this site.
- `submitToJotform` has a `redirects` option, since these forms never send
  `submission-completed`: any reply counts as sent, plus a separate check that
  Jotform is reachable. An entry Jotform rejects would still show as sent.
- Free email addresses are refused (`src/lib/free-email.ts`, Jotform's own
  list), as the Jotforms do, except on corporate gifting (83171595973469).
- Verified: a script compared all 19 configs with the hosted forms (fields,
  required flags, options, consent values, email rule), 0 differences; each PDF
  link answers with the matching file name; pages load with the new form and no
  iframe; intercepted submits on all four templates post the right fields and
  open the right link; failure, honeypot and validation paths; contact and
  careers still work after the shared changes. Lint clean.
- Real test, with approval: one entry (TEST / Please ignore) on 200151888635458
  arrived with every field and the consent, and the web report opened. It can be
  deleted in Jotform. `npm run build` passes, types included, 183 pages.
- Not verified: a real PDF download after a submit, and delivery of the emails.
- Fixed earlier on user approval: 10 insights used 200772027851452, the older
  "AI Led Personalization" form, so 7 content marketing and 2 ABM articles
  offered the wrong report. Nothing on the site uses that form any more.
- Seen in Jotform, not changed: the Google Sheets integration on 200151888635458
  is disabled.

## Careers: native application form, 2026-12-24

Merged to main in PR #17. Deploy not recorded. Replaces the Jotform iframe on `/careers`, the same way
as contact (below).

- `src/components/forms/application-form.tsx` (client), copy and options in
  `applicationForm` in `src/content/careers.ts`. `RadioGroup`, `FileInput` and
  `Honeypot` were added to `fields.tsx`. The section now has the contact page's
  two-column layout.
- Posts to Jotform 242812511285048, "[RNXT] Job Application Leads". The options
  and each opening's title must match that form's dropdowns, so a new opening
  has to be added in both places.
- Follow-ups as on the Jotform: working "Yes" asks experience and notice period,
  "No" asks how soon they can join.
- hr@researchnxt.com (`site.careersEmail`) is the address shown on the page and
  in the failure message, on user direction.
- Jotform emails, on user direction: Notification 1 goes only to
  hr@researchnxt.com (anam.k@ removed). Autoresponder 1 was created in the
  contact one's style: "Thanks for applying to Research NXT", reply-to
  hr@researchnxt.com. Both already apply to the live site.
- The Jotform's hCaptcha was removed on 2026-12-24 with the user's approval;
  every other question, option and condition is unchanged, as are the 938
  entries. The live site embeds the same form, so it has no captcha there until
  this deploys.
- Verified with intercepted submits, nothing sent: required fields, bad email,
  wrong file type, both follow-up paths, the posted field names, the thank-you
  and failure messages. Lint clean.
- Not verified: a real application, and delivery of either email.

## Contact: native form posting to Jotform, 2026-12-24

Merged to main in PR #17. Deploy not recorded. Replaces the Jotform iframe on `/contact`, following the
Bamboo Reports approach (a native form posting to Jotform's submit address, no
API key).

- `src/components/forms/contact-form.tsx` (client), copy in
  `src/content/contact.ts`, POST in `src/lib/jotform-submit.ts`. `Field` gained an
  `error` prop, and `--color-danger` was added for form errors.
- Posts to the original Jotform, 92022271643449 "[RNXT] Business Enquiry Form",
  so its 46 entries stay in one place. On user direction its reCAPTCHA and
  preview widgets were removed on 2026-12-24; nothing else on it changed. The
  live site embeds the same form, so it has no captcha there until this deploys.
- The copy built first, 263568959706073 "(Website)", is no longer used by the
  code. It is still enabled in Jotform and holds one test entry.
- Spam checks replacing the captcha: a honeypot, a 3 second minimum fill time,
  and Jotform's own honeypot and token.
- Success is shown only on Jotform's `submission-completed` message, not on the
  frame's `load`, which also fires for error pages.
- `contactForm.interests` must match the Jotform dropdown. It still lists
  "Prospect Database", which is no longer a solution on the site.
- Verified: lint clean; one real test entry (TEST / Please ignore, with a text
  attachment) arrived on the copy with every field; the network-failure, confirmation,
  honeypot and validation paths were checked with simulated replies.
- Autoresponder 1 on the original was rewritten on 2026-12-24 (it was a short
  plain-text note, subject "Thank You | We have received your Business Enquiry",
  sender "Business Enquiries", reply-to business-inquiries@researchnxt.com), in the
  style of the Bamboo Reports one: sender name Research NXT, reply-to
  enquiry@researchnxt.com, logo rendered from `public/logo.svg` to PNG and hosted
  in Jotform (email apps do not show SVG). It leaves out the visitor's answers on purpose, so
  that without a captcha it cannot be used to relay spam.
- Notification 1 on the original goes only to enquiry@researchnxt.com, on user
  direction; it used to go to three individual team addresses.
- Not verified: a real entry from the new page into the original form, and
  delivery of either email.
- Submit, error and spam-check logic now lives in
  `src/components/forms/use-jotform-form.ts`, shared with careers.

## Homepage hero: static, left-aligned, dark over an office photo, 2026-12-24

Merged to main in PR #17. Deploy not recorded. User direction: no animation in the homepage hero, and
the same alignment as the Bamboo Reports home hero.

- Removed the word-by-word GSAP entrance (`hero-intro.tsx` deleted), the slow
  image drift and its CSS, and the homepage's page-load rise (`anim-rise` on
  `main`). Other pages keep their entrance.
- Copy is left-aligned to the page grid; the wording is unchanged.
- New background: `public/hero-office-wide.webp` (2560x1295), converted from a
  Gemini-generated office photo the user supplied. From 1024px it fills the band
  under ink veils from the left and the foot; below that it sits under the copy
  on a solid ink band, so text never covers the people. `.hero-photo` in
  `globals.css` replaces `.hero-veil`.
- Dark on user direction, like Bamboo's: `bg-ink`, white copy, payoff line and
  link hovers in `text-accent-on-dark` (pale blue; the user disliked the mid
  blue, and a soft orange is on offer but would bend the no-orange-text rule), white focus ring via `.on-dark`. Other page heroes
  stay light.
- The bottom 10% of the photo was cropped off, on user direction, which removes
  Gemini's sparkle mark at every width. `public/hero-updated.webp` (the sunset)
  is now unused but kept.
- Spacing and button size (large, with arrow) matched to the live
  bambooreports.com hero, compared side by side at the same window width.
- Solutions row added on the hero's foot, after Bamboo's capabilities row (user
  asked for it on 2026-12-24, reversing its earlier removal). Links and labels come
  from `solutionsNav`; the one-line descriptions are new copy in
  `heroSolutions` (`src/content/home.ts`) and need the user's approval. From
  1024px it sits on the photo itself, as Bamboo's does. The What we do band further
  down lists the same three solutions and was left as is.
- Height matched on desktop: 692.1px on both at a 1536px window. Phones and tablets
  are not matched, since the photo sits under the copy there.
- The seasonal snowfall still passes over the hero until 31 December.
- `gsap` is now used only by the unused `hero-field.tsx` / `hero-questions.tsx`.
- Verified: lint clean; checked on the running dev server at 1536, 1300, 1045,
  820 and 390px widths. No production build run.

## Seasonal snowfall, 2026-12-22

Ported from bamboo-reports-web (branch `feat/seasonal-snowfall`, not merged
there as of its local main). On branch `feat/seasonal-snowfall` here.

- `src/components/motion/seasonal-snowfall.tsx`, mounted in the root layout:
  light snow on every page from 20 to 31 December, decided by the visitor's
  browser date. Off for reduced motion, ignores the pointer, sits above the
  sticky bars and below the mobile menu (`--z-snow: 45`). Same flake settings
  and colour as Bamboo Reports; the colour is the `--color-snow` token.
- `react-snowfall` ^2.4.0 added to `package.json`. The lockfile entries (it and
  `react-fast-compare`) were copied from the Bamboo Reports lockfile.
- Verified 2026-12-22: `npm install` done, lint clean, `npm run build` passes,
  and the homepage on the dev server shows moving flakes with no console
  errors. Reduced motion, phone widths and the mobile menu were not checked.
- Merged to `main` (PR #16). Remaining: upload a new zip to Hostinger. For it to show this
  season that has to happen before 31 December.

## Image weight: large PNGs converted to WebP, 2026-12-15

Branch `chore/webp-images` (from main, researchnxt-main PR #15). The git pack is about 194 MB and is
almost all the current snapshot, not history (blobs no longer in HEAD total
about 14 MB). Tracked files were 277 MB, of which 191 MB was 518 PNGs.

Done:

- All 174 PNGs over 500 KB converted to WebP at quality 90, same pixel
  dimensions: 151 MB became 19 MB (60 to 97% smaller each, median 85%). That
  is 135 under `public/`, 36 transcript thumbnails and the 3 `sf-covers/`
  files. Originals deleted. Tracked files are now 145 MB.
- 235 references in 102 files rewritten from `.png` to `.webp`. Each was
  resolved to its exact path before rewriting, because many filenames repeat
  across folders (`experts/` vs `voices/`). Smaller PNGs that share a name
  with a converted one keep `.png`, correctly. Every changed line differs only
  in its extension. `PROGRESS.md` was left as a historical log.
- Second batch, same method: the 134 remaining PNGs over 100 KB, minus 3
  transcript graphics where WebP saved 8% or less or grew the file (two
  `business-strategy-articles` infographics and the
  `the-new-normal-accelerate-india-incs-need-for-cloud-computing` thumbnail),
  which stay PNG. 131 files went from about 34 MB to under 10 MB, with 185
  references in 92 files rewritten. Tracked files are now 120 MB. What is
  left: 213 small PNGs (6 MB, mostly logos), 109 JPGs (15 MB, kept because
  re-encoding a lossy format gains little), and SVG/SVGZ vectors.
- `src/app/solutions/[slug]/page.tsx`: the one dynamically built path,
  `/hero-backgrounds/${slug}.png`, now ends `.webp`. The whole
  `hero-backgrounds/` folder was converted (all over 500 KB).
- Verified after each batch: lint clean, build passes (183 pages), all 364 local image paths
  in the built pages exist, and no image link in the static report
  html/css or the transcript markdown that worked on main is broken now.

Open items:

- Open Graph previews for events, interviews, insights, stories and report
  covers can now be WebP. The default OG image was already `/hero.webp`.
  After deploy, check a shared link in LinkedIn's Post Inspector.
- Pre-existing, not caused by this change: the archived AI-led
  personalization report (`public/resources/reports-whitepapers/
  ai-led-personalization/report/`) links 126 `.svg` files that exist only as
  `.svgz`, plus 29 raster links that were already broken on main.
- PR #15 merged into main 2026-12-15, after #14. Hostinger needs a
  redeploy for both. Not yet done: moving
  `transcripts/` (now smaller) out of the repo, deleting
  likely unused images (`public/solutions/*-banner.webp`, `public/hero2.jpg`,
  `public/resources/banners/experts-view-interview.webp`), and the history
  rewrite to shrink `.git`.

### Sample stage

Added `scripts/convert-to-webp.mjs` (uses the `sharp` that next already
installs; never resizes, never deletes originals; `--sample` writes lossy and
lossless copies to `--out` for comparison). Sampled 5 PNGs (a text cover, a
banner, a transparent portrait, a transparent voice card, and a starfield
video card): dimensions unchanged, q90 is 84 to 93% smaller with 37 to 44 dB
PSNR as rendered and no difference visible at 2x zoom; lossless is 33 to 49%
smaller. Transparent areas compare low on raw RGB because WebP drops the hidden
colour under alpha 0, which is invisible.

The user chose q90. Conversion only shrinks checkouts. Shrinking `.git`
itself needs a history rewrite and a force-push of main, which has not been
agreed.

## Vulnerable dependencies patched, 2026-12-15

Branch `chore/patch-vulnerable-deps` (researchnxt-main PR #14). Fixes every package in the Hostinger
scan summarised below:

- `next` and `eslint-config-next`: `^16.3.3` became `~16.4.6`. The tilde is
  deliberate: a caret resolved to 16.5.1, a minor release we have not tested
  on the Hostinger build host, so this stays on the 16.4 patch line. 16.4.6
  covers every Next.js advisory in the scan (highest fix needed: 16.4.5).
- `npm audit fix` updated the transitive packages: sharp 0.35.6,
  source-map-js 1.3.0, cross-spawn 7.1.2, zod 4.6.7, brace-expansion 1.1.22
  and 5.1.4, minimatch 11.0.13 (plus 3.1.5 elsewhere in the tree).
- `npm update flatted js-yaml`: flatted 3.6.1, js-yaml 4.3.3. npm audit did
  not flag these, but Hostinger's scanner does; both stay within their
  parents' existing ranges.

Verified: `npm audit` reports 0 vulnerabilities, `npm run lint` is clean, and
`npm run build` passes on Next.js 16.4.6 (webpack, 183 static pages).
PR #14 merged into main 2026-12-15.
Remaining: redeploy on Hostinger, then rescan in
hPanel to confirm the count drops to 0. npm also warns that the
`unrs-resolver` postinstall script is not covered by allowScripts. That
warning is unrelated to this change and lint works without the script.

### Hostinger vulnerability scan, 2026-12-15

The hPanel Node.js vulnerability scan (2026-12-14 17:31) flags 35 issues
(4 critical, 13 high, 17 moderate, 1 unknown), all "Requires manual patching". What ships at runtime:

- `next` 16.3.4 (direct dependency, `^16.3.3`): 3 critical RCEs (use cache
  typed arrays, Image Optimization with SVG, next/og), 1 high (Server Actions
  DoS) and 14 moderate (cache poisoning and leaks, Image Optimization SSRF,
  HttpOnly cookie exposure). All are fixed by **16.4.5**.
- `sharp` 0.35.4 (optional dep of next, image optimization): high, librsvg.
  Fix 0.35.5.
- `source-map-js` 1.2.1 (via next's postcss): high DoS. Fix 1.2.2.

Dev and lint only (all marked `"dev": true` in the lockfile): cross-spawn 7.0.6
(1 critical, 2 high, Windows only), js-yaml, flatted (3 issues), zod (from
eslint-plugin-react-hooks), brace-expansion 1.1.18 and 5.0.9 (6 issues),
minimatch 10.2.5 (2 moderate; fix is the 11.x major).

Nothing in this scan is patched on the live site until the branch above is
deployed.

## Prospect Database retired as a solution, 2026-12-14

Branch `chore/remove-prospect-database` (researchnxt-main PR #13). Bamboo Reports dropped
its GCC Prospect Data product, and Research NXT no longer offers Prospect
Database as a solution, so the solution is removed:

- `src/content/solutions.ts`: the `prospectDatabase` entry is gone, so the
  solution page, its sitemap entry and its home "What we do" card go with it.
  `solutions` is now Account Intelligence and Research-Based Marketing.
- `src/config/nav.ts`: the "Prospect database" item is gone from the
  Solutions menu and the footer.
- `src/app/solutions/[slug]/page.tsx`: the prospect-only proposition layout
  (stacked full-width paragraphs) is removed, so every solution uses the
  two-column layout.
- `src/app/page.tsx`: "What we do" has three cards, laid out one per row on
  phones and three across from `md` (was 2 then 4 columns, which would have
  left an empty column on desktop and a lone card on mobile).
- `next.config.mjs` (all permanent): `/solutions/prospect-database`,
  `/prospect-database`, `/pd-datasheet-download` and the `/solutions` index
  now go to `/solutions/account-intelligence`. `REDIRECTS-PROPOSAL.md` updated.
- Copy: About timeline "prospect intelligence at scale" became "account
  intelligence at scale"; the "Data products" engagement mode no longer
  offers "On-demand prospect lists"; the contact page description and intro
  name account intelligence instead of a prospect database; the default site
  description covers account intelligence, research-based marketing and GCC
  intelligence.
- `public/hero-backgrounds/prospect-database.png` deleted (the template built
  its path from the slug); its prompt stays in `solution-prompts.md` with a
  retirement note.

Kept on purpose: the Zycus success story
(`/resources/success-stories/prospect-database/zycus`), its testimonial in
`resources.ts`, and the `prospect-database` project bucket it is filed under
in `src/content/insights/index.ts` (comment updated). Interview and article
text that merely uses the word "prospect" is unchanged.
`public/solutions/prospect-database-banner.png` is left alone: no banner in
`public/solutions` is referenced by the site, before or after this change.

Verified: ESLint clean on `src` and `next.config.mjs`. On the user's running
dev server (port 3000): the four old addresses return 308 to Account
Intelligence, the Zycus story and Account Intelligence return 200, the home
page shows three equal cards on desktop and one per row at 390px, and the
header and footer no longer link Prospect Database. Typecheck and build were
not run (project command rule).

The announcement bar is untouched here: it already promotes the India GCC
Momentum Report, December 2026 Edition (see the 2026-12-11 entry below).

## Announcement bar switched to the India GCC Momentum Report, 2026-12-11

Updated `src/content/announcement.ts` to match the strip now on bambooreports.com (read from the live page): message "The India GCC Momentum Report: every GCC move, tracked.", short line "India GCC Momentum Report.", CTA unchanged ("Download for free" / "Download"). The href now points at `reports/india-gcc-momentum-report-december-2026`, keeping our `src=rnxt-announce` tag (Bamboo's own bar uses `src=momentum-announce`). No component or layout change; the strip's colors and structure on Bamboo could not be inspected (the fetch returned text only), so the existing `bg-bamboo-navy` styling is kept. Not linted (node_modules is not installed in this checkout) and not checked in a browser.

The sections below are the original planning notes, kept as written. Some items
are out of date (the forms, OG images and the resource pages are done) and they
have not been re-audited.

## Decisions made

| Question | Decision |
| --- | --- |
| Content scope | Migrate all ~106 posts (deferred to Phase B) |
| Content storage | Typed TS / MDX in-repo, no CMS |
| Resources IA | One `/resources` hub with type filters, sub-routes retained (Phase B) |
| GCC Intelligence | External link to Bamboo Reports; no internal solution page |
| Phase A scope | Core marketing pages only; Resources excluded |
| Forms | Non-functional placeholders for now |
| Imagery | Generated gradient placeholders, no asset migration yet |

---

## PENDING

### Incomplete from the Phase A plan

**1. OG images — not done.** No `opengraph-image` file exists and no `images:` is set in any metadata; the `openGraph` block only carries `type`/`siteName`/`locale`. Every LinkedIn and Twitter share currently renders a blank card. This was listed in Stage 6 of the approved plan and was not delivered.

**2. Visual verification — never run.** No browser was available (Chrome extension not connected). Unverified:
   - Responsive pass at 375 / 768 / 1280
   - Keyboard-only pass — the mobile-sheet focus trap and nav dropdown keyboard behaviour are correct by inspection but have never been exercised
   - Lighthouse (targets: 95+ performance, 100 accessibility)

### Phase B — Resources (deferred by design)

- `/resources` hub with type + topic filters; four internal category placeholder pages now exist (Experts view has graduated to a real page), but the hub does not
- Remaining detail templates: insight (article format), case study, event; the reusable report landing template (Implementer’s Guide) and the interview template (Experts view) now exist
- Migrate ~106 WordPress posts to MDX, with `legacyPaths` frontmatter driving a generated redirect map
- Replace the three hardcoded arrays in `content/home.ts` with a `getFeaturedResources()` call

Content-URL redirects (`/blog/…`, `/experts-view/…`, `/microsite/…`, `/case-study/…`, and the other WP category prefixes) are **no longer absent**: as of 2026-09-18 the map in `next.config.mjs` carries 214 rules covering every legacy URL whose target now exists. What is still absent is deliberate, and tracked row by row in `REDIRECTS-PROPOSAL.md`: a legacy URL gets a rule only once its content has a real home, so nothing redirects to a page that does not answer it.

### Phase C — Wiring (deferred by design)

- Wire `ContactForm` and `ApplicationForm` to a real backend, including resume upload
- Migrate real imagery from the WordPress media library (replaces `components/ui/placeholder.tsx`)
- Analytics
- Error reporting in `error.tsx`
- Decide whether Bamboo Reports folds into this codebase or stays separate

All Phase C work is marked `TODO(phase-c)` in source.

### Minor

- Legacy URLs redirect in two hops (`/about-us/` → `/about-us` → `/about`) because Next normalises the trailing slash before matching redirects. Search engines follow this fine; fixing it would destabilise trailing-slash handling sitewide for little gain.
- `--color-brand-orange` is declared but unused, so Tailwind drops it from the compiled CSS. Available when wanted.

---

## Findings from the live site worth acting on

- **Broken LinkedIn link.** The live WordPress footer points at `linkedin.com/company/10452329/admin/` — an admin-only URL that 404s for ordinary visitors. `config/site.ts` uses the public form. Worth fixing on the WordPress site too, since it will keep running until cutover.
- **Duplicate legal page.** `/survey-terms/` is a strict subset of `/survey-terms-conditions/` — the latter adds the Salesforce sponsorship intro and the government/Salesforce-employee exclusion. Consolidated to `/terms/survey` with no loss.
- **Redundant Resources sections.** Insights and Experts View both surface the same AI articles; report launches appear under both Events and Reports. The Phase B unified hub resolves this.
- **Eleven-plus URL prefixes** for what are really four content types (`/blog/`, `/martech/`, `/experts-view/`, `/microsite/`, `/case-study/`, `/business-strategy/`, `/cloud-computing/`, `/bambooreports/`, `/guide-to-ai/`, `/interviews/`, `/article/`, `/campaign-management/`, `/customer-experience/`).
