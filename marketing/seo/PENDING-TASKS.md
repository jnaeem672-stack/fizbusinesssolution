# FIZBS pending tasks (saved 20 Oct 2026)

Two named tasks to pick up later. Data comes from the Semrush trial exports of 20 Oct 2026.

## 8 Nov 2026 (full-on SEO push): new market pages Tunisia + Oman + Bahrain (EN+AR, built)
- Owner ("aaj aur abhi, full on SEO, make us rank in the market"): reviewed the two main hubs (/ar/assignment-help-saudi-arabia at pos 6, /assignment-help-uk at pos 80) and found both already strong and comprehensive (17/12 sections, 13 FAQs), so bloating them is low-value. Redirected effort to NEW market pages that capture new queries in less-competitive markets. Owner picked "all three".
- Built 6 new geo money pages on the Egypt/Qatar/Kuwait template: /assignment-help-oman + /ar (OMR), /assignment-help-bahrain + /ar (BHD), /assignment-help-tunisia + /ar (GBP display + Tunisian dinar confirmed on WhatsApp, the Egypt approach). Real local universities, cities, time zones and unique intros/context per country. pricing.ts: added OMR (0.5x) and BHD (0.5x) to Currency / CURRENCY_FACTOR / AR_CURRENCY_WORD, OMAN_SLUGS and BAHRAIN_SLUGS, and tunisia -> GBP_SLUGS. Wired into index.ts (EN/AR arrays, SERVICE_LINKS, GULF_LINKS now 6 countries, linkGroupsForPage Gulf + region groups), arLinks.ts (AR nav) and HomeSeoHub.tsx ("Gulf and North Africa" group). Sitemap 156 -> 162. QA: tsc + build clean, currency renders correctly (OMR 10 / BHD 10 / £20 / ريال عماني / دينار بحريني / جنيه إسترليني), 1 H1 each, no em/en dashes, no banned phrases.
- TODO after deploy: Request-Index the 6 new URLs in GSC and submit to Bing. NEXT phases still open: topic clusters feeding the hubs, and backlinks to the money pages (owner's part).

## 8 Nov 2026 (later): money-pages impression analysis + sidebar "Assignment Help" CTA on all blogs (built)
- OWNER QUESTION: why do money pages get so few impressions vs the blog? GSC (3mo, 8 Nov): single blog /ar/blog/what-is-an-assignment = 8,335 impr @ pos 6.5; ALL money pages (URL contains "assignment-help") COMBINED = 1,010 impr @ avg pos 60.2 (page 6), 12 clicks. Commercial demand IS there (assignment help birmingham 102 impr @ pos 90, leeds 81 @ 84, bristol 76 @ 79; 58 commercial queries) but we rank pos 70-90 so near-zero clicks. DIAGNOSIS: not low demand, it is low ranking from low authority + fierce UK competition. /ar/assignment-help-saudi-arabia ranks well (pos 5.9) but low impressions because Arabic commercial volume reaching it is small.
- ACTION (owner: "aaj aur abhi, UK pe bhi focus"; owner preferred a visible CTA over buried inline text links): added a prominent "Assignment Help" button (gold, FileText icon) to the top of the sticky right sidebar on EVERY blog post (src/components/blog/BlogPostPage.tsx). EN -> /assignment-help-uk, AR -> /ar/assignment-help-saudi-arabia. Demoted the "See Instant Price" button to outlined so the assignment CTA is the single gold button. This funnels every blog's readers to the money page AND gives every blog a sidebar link to it (internal-link equity). First tried inline paragraph links (PR #19) but owner wanted a visible CTA instead, so that approach was dropped.
- NEXT (proposed, needs go-ahead): enrich the money pages themselves (UK hub /assignment-help-uk + AR /ar/assignment-help-saudi-arabia) with commercial keywords (Semrush volumes) + FAQs so they rank for more commercial queries; build backlinks to the top 2-3 money pages. UK city pages (pos 80, essay-mill competition) are low ROI without backlinks, so do not chase them yet.

## 8 Nov 2026: /ar/blog/what-is-an-assignment content push (built) + Egypt indexing done
- Egypt indexing: Request-Indexed /assignment-help-egypt + /ar/assignment-help-egypt in GSC on 8 Nov ~01:50 PKT (both "URL unknown to Google" -> priority crawl queue; EN needed a retry after a transient "Oops, something went wrong" error). /contact checked = already indexed, no request needed. Qatar/Kuwait EN+AR were already indexed earlier (6 Nov). So all 6 new country pages are now handled on Google; owner submitted all 6 to Bing himself on 6 Nov.
- SEO item (owner picked option A on 8 Nov): enriched the biggest-traffic page /ar/blog/what-is-an-assignment (was ~5,717 impr, pos ~6.6; top query اسايمنت بالانجليزي) to push toward top 3. Added (a) a worked-example section: a real English PEEL paragraph answering "Discuss one benefit of teamwork", with the source marked illustrative [Author]([year]) so students replace it; (b) an Egypt paragraph naming AUC/GUC/BUE and the English-medium government faculties (Egypt = 72% of organic traffic); (c) 3 long-tail FAQs (ترجمة assignment / معنى assignment في الجامعات المصرية / كم درجة الاسايمنت). Updated `updated` -> 2026-11-08 (sitemap lastmod + dateModified refresh). Title/meta left unchanged (per 25 Oct note: recheck CTR on 8 Nov, no title change yet). QA: tsc clean, next build clean, exactly 1 H1, FAQPage schema now 13 questions, no em/en dashes, no banned phrases. File: src/content/blog/ar-what-is-an-assignment.ts.
- TODO after deploy: Request-Index the updated URL in GSC ("Page changed"), and re-check its CTR/position in ~1-2 weeks against the 2-week baseline.

## 5 Nov 2026: homepage hero re-worded (DEPLOYED) + PENDING INDEXING QUEUE for the routine
- Homepage hero re-worded + deployed to main (PR #12, live-verified). H1 'Assignment & Dissertation Help UK,
  Saudi Arabia & UAE' -> 'Expert Assignment & Dissertation Help' (Expert gold). New subtitle: "Qualified subject
  experts supporting university students across the UK, the Gulf and worldwide since 2015, with expert guidance,
  accurate referencing and 24/7 WhatsApp support." Title: 'Expert Assignment & Dissertation Help | UK & Gulf | FIZBS'.
  Meta description updated. Markets kept via subtitle + stats (UK & Gulf) + Organization schema; geo pages unchanged.
  Files: src/components/home/HomeHero.tsx, src/app/(en)/page.tsx.

PENDING INDEXING QUEUE (owner asked 5 Nov "routine mein daal du"): GSC Request-Indexing quota was already exhausted
on 5 Nov ~02:00 PKT (rolling ~24h window, had been used ~20:30 PKT 4 Nov). DO THIS IN THE NEXT ROUTINE RUN once quota
has reset: inspect each URL below and Request Indexing ONLY for those still showing "URL is not on Google" (some may
have self-indexed since the 23 Oct snapshot, like finance-accounting did). Daily quota ~10-12 URLs, so prioritise top-down.
  1. https://fizbusinessolutions.com/  (homepage -- just re-worded 5 Nov; re-crawl to pick up the new H1/title. It is
     already indexed, so use "Page changed? REQUEST INDEXING". Will also self-crawl naturally; low urgency.)
  2. https://fizbusinessolutions.com/research-methodology-help  (confirmed "Discovered - not indexed" 4 Nov, quota-blocked)
  3. https://fizbusinessolutions.com/proofreading-editing-services  (not yet inspected)
  4. https://fizbusinessolutions.com/ar/thesis-help
  5. https://fizbusinessolutions.com/ar/phd-admission-scholarship-help
  6. https://fizbusinessolutions.com/ar/programming-help
  7. https://fizbusinessolutions.com/ar/assignment-help-dammam
  8. https://fizbusinessolutions.com/blog/human-vs-ai-academic-writing
  9. https://fizbusinessolutions.com/blog/how-to-write-a-research-question
  10. https://fizbusinessolutions.com/blog/how-to-write-a-dissertation-introduction
  Lower priority if quota allows / next day: /blog/computer-science-dissertation-topics, /blog/finance-accounting-dissertation-topics,
  /blog/gibbs-reflective-cycle-guide, /blog/nursing-healthcare-dissertation-topics, /ar/blog/how-to-write-a-research-introduction,
  /ar/blog/how-to-write-an-abstract, /ar/blog/thesis-cover-page-and-dedication, /contact.
  Already requested 4 Nov (in Google's queue, do NOT re-request): assignment-help-dammam, data-analysis-help,
  assignment-help-uae, assignment-help-usa, coursework-report-help, excel-data-analysis-help.

## 4 Nov 2026: full GSC deep audit + Request Indexing (6 money pages)
Owner asked for a detailed "check everything" GSC audit (read-only), then "request index". Done via owner's Chrome.
GSC AUDIT (data 23 Oct - 3 Nov, domain property sc-domain:fizbusinessolutions.com):
- Indexing: 175 indexed / 97 not-indexed. Not-indexed reasons: Discovered-not-indexed 52 (the actionable bucket),
  Alternate-canonical 25 (www dupes, fine), Page-with-redirect 15 (intentional 301s, fine), Crawled-not-indexed 5.
- The 52 "Discovered" (snapshot 23 Oct) breakdown: ~18 /experts/ profiles (low value, consider noindex), ~15 EN
  service pages, 4 city pages (dammam/uae/usa/leeds), 7 blog, 7 /ar/, 1 /contact. NOTE: snapshot is stale -- on live
  inspection 4 Nov, 11 of these service/city pages are ALREADY indexed (finance-accounting, thesis-help,
  research-proposal, marketing, healthcare-nursing, business-management, leeds, case-study, computing-it, engineering,
  literature-review). So real not-indexed set is much smaller than 52.
- Sitemaps: sitemap.xml Success, last read 3 Nov, 175 discovered (local build has 180 -- 5-URL gap to reconcile).
- HTTPS: perfect (0 non-HTTPS, 95 HTTPS). Manual actions: clean. Security: clean. Breadcrumbs schema: 87 valid, 0 invalid.
- Core Web Vitals: no CrUX field data (traffic too low) -- not an error. Crawl stats: 12.1K req/90d, avg 330ms, 97% OK(200),
  5XX <1%; By purpose Refresh 96% / Discovery 4% (low discovery = low-authority crawl-budget signal); Googlebot Desktop 79%.
- Performance (3mo): 98 clicks, 16.6K impr, CTR 0.6%, avg pos 18. Top queries ALL Arabic (#1 اسايمنت بالانجليزي 12 clicks).
  Countries by clicks: Egypt 26 (5,342 impr), Saudi 11 (1,293), Pakistan 8, UK 7 (3,311 impr -- buried, CTR ~0.2%).
- External links = 0: this is the KNOWN GSC 2-4 week lag (see 2 Nov note lines 73-77), NOT a crisis. Internal links 5,123, healthy.
REQUEST INDEXING 4 Nov (owner's Chrome, only pages confirmed not-indexed on live inspection): 6 submitted OK before quota hit:
  /assignment-help-dammam, /data-analysis-help, /assignment-help-uae, /assignment-help-usa, /coursework-report-help,
  /excel-data-analysis-help. QUOTA EXCEEDED on 7th (/research-methodology-help, confirmed Discovered) -- do it + any others tomorrow.
WIRING FINDING (needs code check, NOT just manual requests): 5 pages inspect as "URL unknown to Google / No referring
  sitemaps detected / No referring page": dammam, uae, usa, coursework-report-help, excel-data-analysis-help. They appear
  disconnected from the sitemap Google reads and/or internal links point only to the www variant. Ties to the 180-vs-175
  sitemap gap + legacy www/non-www. By contrast data-analysis-help & research-methodology-help show sitemap + referring
  page (proper "Discovered", just awaiting crawl). ACTION: investigate why those 5 are not in Google's sitemap / orphaned
  on the non-www canonical, so they get discovered naturally. (NOT yet started -- awaiting owner's go-ahead.)
NOTE: the 5 new qualification pages (access-to-he, cim-level-7, btec-nationals, cache, nebosh) were deployed + Request-Indexed
  earlier; today's quota was shared with those.

## 2 Nov 2026: homepage reviews section + /ar/student-services reframe + QA
DONE today (all deployed to main, GSC Request-Indexed + Bing IndexNow HTTP 200 on 2 Nov):
- Homepage customer-reviews section on BOTH / and /ar (PR #7; navy cards + seamless infinite loop PR #8).
  "What Our Customers Say" / "آراء عملائنا" after How-it-works, before final CTA. 7 real reviews published (5 WhatsApp
  anonymous by work-topic + 2 Google verbatim with contributor-profile links). No stars (no explicit ratings), no
  Review/AggregateRating schema. Owner-relayed summaries kept unpublished (publishable:false). Data: src/data/reviews.ts.
- /ar/student-services reframed OFF "library" (مكتبة) -> assignments/assessments + services (PR #9). New title/meta/H1/
  hero/intro/keywords; removed 2 library sections + 3 library FAQs; added assignments-&-assessments lead section + FAQs.
  /ar/assignment-help-riyadh also cleaned of "مكتبة" (removed keyword + reworded 2 disclaimers + 1 FAQ). Genuine library
  refs elsewhere (Saudi Digital Library, university library, 3ds Max furniture) left as-is.
- QA 2 Nov: EN homepage PageSpeed MOBILE = Perf 92, SEO 100, A11y 100, Best Practices 100, TBT 0ms, CLS 0.002, LCP 2.9s,
  FCP 1.9s, SI 3.9s (LCP/SI still hero-image-bound on slow 4G = pre-existing mobile-hero item). No console/hydration
  errors on /, /ar, /ar/student-services. student-services: exactly 1 H1, canonical OK, schema Service+Breadcrumb+FAQPage,
  0x "مكتبة", no broken links (102 checked). hreflang empty on student-services (pre-existing, not from today's change).

QUEUED FOR TOMORROW (owner said "kal pe daal du" on 2 Nov 05:53; discuss each before building, per routine):
1. Content push /ar/blog/what-is-an-assignment (5,717 impressions, position 6.6 -- biggest traffic page): enrich to push
   toward top 3. Target queries: اسايمنت بالانجليزي (705 impr pos 4.6), اسايمنت, معنى اسايمنت, كيف اكتب اسايمنت بالانجليزي.
2. Content push /blog/uk-university-grading-system (2,422 impr, position 11.3 -- top of page 2 -> onto page 1).
   Target: "what is merit grade in uk", UK degree classifications (first/2:1/2:2/pass, merit, distinction).
3. Arabic citations project Page 4 /ar/blog/apa-referencing-guide (next in that project's order; real verified APA
   citations 2020+, humanized, no Wikipedia, never fabricate), then Page 5 theoretical-framework-and-literature-review.
OPTIONAL (owner's call): change nav/link label "مكتب خدمات طلابية أونلاين" (online office) -> "خدمات طلابية أونلاين" across
   src/constants/arLinks.ts, src/content/arHome (linkLabel) and blog cross-links, for full no-physical-place consistency.

## 2 Nov 2026: TECHNICAL SEO audit + plan (owner shared an "8 technical SEO secrets" video; approved the plan 07:06, BUILD TOMORROW; discuss before building)
Audit done 2 Nov against the 8 points (local prod build crawl). ALREADY GOOD, do NOT redo:
- JS rendering: PASS. Site is Next.js SSR/SSG -- raw HTML (no-JS) has all content, H1s, nav and internal links on every
  page type (home 4,649 words/190 links; blogs 2.6-4.4k words; landing 3-3.6k). No client-only-render risk.
- Orphan pages: 0. Internal link equity: healthy (top inbound = commercial pages; 0 tag/pagination/author/archive/search
  low-value pages). Render-blocking: lean (1 blocking script + 2-4 route CSS per page; LCP is hero-image-bound only).
- Schema present: FAQPage (all), BlogPosting (blogs), Service (landing), WebApplication (tools), BreadcrumbList, Organization,
  WebSite, CollectionPage (samples). Mobile: viewport ok, no overflow, sticky elements <30% screen, no interstitials.
PLAN (actionable, build tomorrow on owner's yes, one item at a time, then deploy + re-index):
1. HowTo schema (JSON-LD) on how-to blog posts that have real step lists (e.g. how-to-write-a-dissertation,
   how-to-structure-a-university-essay, how-to-email-a-phd-supervisor, ar how-to-make-a-questionnaire,
   ar how-to-write-a-research-proposal, etc.). Build steps from each post's existing `steps`/section content -- do NOT invent.
   Find where BlogPosting JSON-LD is generated (schema component / blog [slug] page) and add HowTo for eligible posts.
   Owner's pick to start first (2 Nov).
2. Person schema + BreadcrumbList on /our-team (only Organization now). Use real founders/team from src/content/experts
   (name, jobTitle, honorific/degree). E-E-A-T signal. No fabricated people.
3. Per-page-TYPE PageSpeed (video point: don't only test homepage): run PSI mobile on 1 blog + 1 landing + 1 tool page via
   the owner's Chrome when connected; home already = Perf 92. Also skim GSC Core Web Vitals report for field data.
4. Log file analysis: NEEDS owner to export Hostinger access logs (sandbox cannot reach them). Then analyse Googlebot crawl
   behavior, crawl-budget waste, redirect chains, crawl errors not shown in GSC.
Do NOT add Review/AggregateRating schema (fake/aggregate-review policy). Speakable schema optional/low priority.

STANDING RULE (owner, 2 Nov 17:49) for backlinks / link-building: NEVER use "مكتبة خدمات الطالب" (student-services
LIBRARY) framing or anchor again. Future guest posts, directories and anchors must align with the new positioning:
"خدمات طلابية" / "assignment help" / "مساعدة في الواجبات والتقييمات". The 2 Nov backlink batch (28 links: taabli,
*.mn.co, life-wiki, ayurvedaliving, ~19 directory/bookmark sites) was built on the OLD library article BEFORE today's
reframe, so its library framing is legacy, not a new error. Backlink-quality review of that batch: mostly low value --
.mn.co links are nofollow or login-gated (zero value), ayurveda is off-topic, directories are low-quality networks
(do-follow to homepage but heavily discounted); a few real do-follow links (taabli, life-wiki) carry the legacy library
title. Anchor profile is natural (branded/naked-URL) so no penalty risk, no disavow needed -- just prioritise quality
(relevant editorial links like USC Scalar) over these networks going forward.

.EDU GUEST-POST PLAN (decided 2 Nov 23:xx): owner has a contact (same person who placed the live USC Scalar post) with
access to ~15 US university .edu open-publishing platforms (msu, temple, scalar.usc, bowdoin, betheluniversity, arizona,
columbia, skku, harvard, khai, tamu, umich, uw, ucr, oregonstate). STRATEGY agreed: concentrate all .edu links on the
HOMEPAGE (fizbusinessolutions.com/), NOT 15 different pages/keywords; vary the ANCHOR text (mostly branded "FIZBS" +
naked URL, partial-match like "academic assignment help" occasionally, exact "assignment help" only 2-3x total) to stay
natural (avoid Penguin over-optimisation); each article a UNIQUE genuinely-useful study-skills topic (15 distinct topics
proposed in chat, e.g. dissertation timeline, marking rubrics, Harvard vs APA, research proposal, PEEL method, SPSS for
beginners, viva prep, questionnaire design) with ONE natural contextual link to the homepage; NO "library" framing; no
banned phrases (plagiarism-free / 100% original / zero AI / grade guarantee / coaching). Owner to proceed; when each post
is live, verify do-follow/anchor/quality via Chrome.

BACKLINK MONITORING REMINDER (owner asked 2 Nov 23:53 to revisit at end of day + later): GSC Links report shows External
links = 0 on 2 Nov -- NORMAL, the links are brand-new and GSC's Links report lags 2-4 weeks (Google must crawl+process the
linking page first). ACTION in ~2-4 weeks (and in daily routines): check GSC > Links > External, and Semrush Backlinks,
for Scalar, guestpostingforseo and the .edu posts appearing. Login-gated *.mn.co links will NEVER show (uncrawlable).
GSC shows only a sample. Internal links = 5,123 (homepage #1 linked) -- reinforces the homepage-as-target choice.

## 31 Oct 2026: qualification pages + Request Indexing
- Deployed 10 qualification pages (commit 9763562, branch content/en-qualification-pages merged to main):
  - NEW (4): /ilm-assignment-help, /qualifi-assignment-help, /cips-assignment-help, /health-social-care-diploma-help.
    Each distinct, pattern-compliant (verified internal links, FAQ link fields, calculator "on this page", service-specific
    WhatsApp, updated 2026-10-31). Added to Services page (servicesCatalog "Professional Qualifications") + QUALIFICATION_LINKS.
  - ENRICHED (6): /cipd, /cmi, /hnc, /hnd-hnc, /othm-athe, /mfrd -assignment-help (updated date, verified links, FAQ links).
  - Live-verified via Chrome (all 200; footer qualification group now shows all 10).
- GSC Request Indexing (sc-domain:fizbusinessolutions.com, owner's Chrome, 31 Oct ~22:4x PKT): 11 URLs requested OK:
  the 4 new pages, /ar/blog/how-to-write-a-research-proposal, /ar/blog/quantitative-vs-qualitative-research, and
  /cipd, /cmi, /hnc, /hnd-hnc, /othm-athe -assignment-help.
  - QUOTA EXCEEDED on the 12th (MFRD). DONE 1 Nov ~23:35 PKT: Request Indexing /mfrd-assignment-help submitted OK (now
    shows "URL is on Google"). So all 12 of the 31 Oct new/changed URLs are now Request-Indexed in Google.
- Bing IndexNow (1 Nov ~02:5x PKT, via www.bing.com same-origin POST, key a94d7df1bc05d1cf910169daf3e7c6d6): the same
  12 URLs submitted, HTTP 200 OK. (Sandbox curl to api.bing.com is proxy-blocked; do IndexNow via the owner's Chrome.)
- Tier 2 qualification gaps still open if owner wants them later: CIM, Level 5 DET / teaching diplomas, NEBOSH.

## Daily SEO routine (owner asked 20 Oct 2026: use the Semrush data for SEO with full effort, every day)
Every day at 11 AM Pakistan time a reminder arrives in the working chat. Each day:
1. Save any new Semrush exports the owner sent into marketing/seo/semrush/ and add the key numbers below.
2. Check yesterday's new pages are live, then give the owner the URLs for Search Console "Request Indexing".
3. Propose the day's SEO item from the agreed order with its target keywords and numbers. Build only after
   the owner says yes (owner rule: discuss each SEO item before doing it).
4. Give the owner a short Semrush keyword list when the next items need data (free plan: 10 requests a day).

## Arabic blog citations project (owner, 30 Oct 2026)
Owner wants real, verified citations added to 5 Arabic blog pages (humanized, APA in-text + References/المصادر box,
2020+ only, peer-reviewed or credible sites, NO Wikipedia/blogs, NEVER fabricate). Do NOT build English versions of
the Arabic-only pages. One page at a time; show owner, deploy on his yes, then re-index. `updated` field set so the
sitemap lastmod/dateModified refresh.
- Page 1 /ar/blog/human-vs-ai-academic-writing: DONE + deployed + GSC re-indexed + Bing submitted (sample, earlier).
- Page 2 /ar/blog/how-to-write-a-research-proposal: DONE 30 Oct (branch content/ar-research-proposal-citations, merged
  to main). 16 in-text citations, 8 sources (Saunders 2023, Creswell 2023, Bell 2022, Braun & Clarke 2022, Adu 2022,
  Newman 2021, Verbeke 2023, Paul & Criado 2020). Live-verified. Bing submitted 30 Oct 15:47.
- Page 3 /ar/blog/quantitative-vs-qualitative-research: DONE 30 Oct (branch content/ar-quant-qual-citations, merged).
  ~20 in-text citations (max density), 9 sources (4 textbooks above + Hennink & Kaiser 2022, Dalkin 2021, Olmos-Vega
  2023, Adu 2022, Newman 2021). Added Kaggle/Statista, NVivo/MAXQDA, Python. Live-verified. Bing submitted 30 Oct 15:47.
- DONE 31 Oct: Request Indexing submitted in Search Console for Page 2 and Page 3 (both were re-queued):
  https://fizbusinessolutions.com/ar/blog/how-to-write-a-research-proposal
  https://fizbusinessolutions.com/ar/blog/quantitative-vs-qualitative-research
- Remaining (next in order, same rules): Page 4 /ar/blog/apa-referencing-guide (what APA7 is, which universities,
  formatting: no table of contents, hanging/first-line indent, with examples). Page 5
  /ar/blog/theoretical-framework-and-literature-review (VERY dense citations, every other line; research gap,
  literature matrix, theories, conceptual framework: IV/DV/moderating/mediating variables).

## Scheduled queue (owner, 20 Oct night)
- 21 Oct: Quick wins DONE (commit f7c52a1): Harvard tool title "Free Harvard Reference Generator | Harvard Referencing Tool",
  degree tool "University Grade Calculator UK", Saudi assignment page "مساعدة في حل الواجبات" + English assignments
  section, graduation guide (مشاريع تخرج, بحث تخرج FAQ), AutoCAD + Revit section, SPSS assignment and statistics
  dissertation help, law page (tort, contract, criminal, company subsections, law dissertation section).
  "رسالة ماجستير" went on /ar/dissertation-help-saudi-arabia (the master's page), not ar-thesis-help (PhD page), so
  two pages do not compete. Request Indexing for these 8 pages on 22 Oct.
- 21 Oct: Questionnaire guide DONE: /ar/blog/how-to-make-a-questionnaire (عمل استبيان, نموذج استبيان, مقياس ليكرت,
  استبيان قوقل section, صدق وثبات, sample questionnaire). Linked from the hub, research steps and quantitative guides.
  Next in order: OSCOLA referencing generator and guide (UK), then Arabic presentation page.
- 21 Oct, after Quick wins (owner moved it up on 20 Oct 23:29): Task C "Business Profile". The owner says FIZBS
  has a person, phone number and address in Saudi Arabia, the UK and the USA. For each one, check with the owner
  before any profile: does that person really work for FIZBS from that place, meet or serve students there (or
  travel to them), with set hours, and can they pass Google's video verification? If yes, plan one profile per
  real location (hide a home address and use a service area). Never store their addresses or numbers in this
  repo (it is on GitHub); keep them only in the chat.
- Task C answers (21 Oct 17:41): the Saudi, UK and USA people work from home, all work is online (no in-person
  meetings), service is 24/7, and they cannot pass video verification. So NO new Business Profiles for those three
  places (not eligible under Google rules; risk of suspension). Instead: Saudi person posts Haraj, Mstaml and
  OpenSooq listings with a Saudi number; UK and USA people help collect real reviews (Trustpilot, Facebook);
  owner may add local WhatsApp numbers to the contact page if those people agree. Still to do: copy-paste pack
  for the existing profile (ask the owner where that profile is set up).
- Task C also covers improving the existing profile: prepare a copy-paste pack for the existing
  Google Business Profile: main and 2 to 3 secondary categories, 750-character description (Saudi and UK students),
  services with prices (from £20 / 100 riyal per 1,000 words), website and WhatsApp links, photo list (no student
  results), review reply template. First ask the owner: which city/address is the profile on, and does FIZBS have a
  real person or place in Saudi Arabia? Never a fake Saudi address: Google allows only real locations, service
  area about 2 hours' drive, and may suspend profiles that break this.
- Offered, waiting for owner's yes: "Backlink Kit" (profile texts EN/AR, categories, signup links for LinkedIn,
  YouTube, Pinterest, X, Trustpilot, Crunchbase, Haraj, Mstaml, OpenSooq, UK listings if a UK address exists);
  Arabic reviewer job post for Khamsat/Mostaql; 2 to 3 guides for Issuu/Medium.
- Owner budget idea: PKR 50,000 a month = 20,000 Saudi Arabic reviewer, 15,000 short Arabic videos for guides,
  15,000 outreach freelancer from month 2 (pay for work, never pay sites for links). No agency, no Semrush Pro for now.
- Owner to-do: Search Console export (Performance, country Saudi Arabia, 3 months, Queries and Pages), Semrush
  Position Tracking setup (10 Saudi keywords, mobile), Site Audit, and confirm nobody bought links.

## Search Console 24 h (23 Oct 2026, owner screenshots)
- 759 impressions, 4 clicks, avg position 18.8 (19 Oct: 179 a day at about 50). /ar/blog/what-is-an-assignment had
  445 impressions at position 6.2 and 0 clicks (queries اسايمنت بالانجليزي 47, اسايمنت 28, assignment معنى 26).
  Arabic guides on page 1: scientific-research-steps 6.5, research-conclusion 8.8, graduation 8.3, questionnaire 9.5.
- Countries: Egypt 369 impressions (pos 6.3), UK 69 (51), Saudi 63 (18.4), US 46 (58), Jordan, Yemen, Syria,
  Libya, Iraq, Algeria at 7 to 8. UK queries are mostly the Harvard generator at 66 to 83 (needs backlinks).
- Owner (23 Oct): Egyptian students on UK, US, Canadian or Dubai-style programmes are welcome if they pay.
- Done 23 Oct: اسايمنت guide CTR update (title "اسايمنت بالانجليزي (Assignment): المعنى ونموذج جاهز", answer-first
  intro, "نموذج اسايمنت جاهز" template section with English sentence starters, section on British, American and
  Canadian programmes in Egypt and the Gulf, 4 new FAQs incl. يعني ايه اسايمنت). BlogPost now has optional
  `updated` (dateModified and sitemap lastmod). Check its CTR in Search Console around 30 Oct.
- Semrush to check (UK): digital marketing dissertation topics, harvard referencer, how to harvard reference in text.

## Search Console check (24 Oct 2026, 02:15 PKT, Claude in the owner's Chrome)
- Last 24 h: 723 impressions, 3 clicks, avg position 20.2. Final 28-day data ends 21 Oct: 12 clicks, 1.59K
  impressions, CTR 0.8%, position 42.1; 21 Oct alone 519 impressions at 26.2 (19 and 20 Oct about 178 at 50).
- Last 24 h is mostly the اسايمنت guide (اسايمنت بالانجليزي 52 at 7.0, assignment معنى 32, اسايمنت 29, يعني ايه اسايمنت 14)
  with 0 clicks. URL Inspection: Googlebot crawled it 23 Oct 18:33, after the CTR update, so the new title should
  show from now. Compare CTR on 30 Oct before changing anything else.
- 28 days by theme: Harvard tool queries 372 impressions at about 79 (needs links, not on-page work); primary vs
  secondary 152 at 59; Arabic queries 153 at 8; UK city "assignment help" 91 at 78; dissertation 37 at 34.
- Page indexing report (last update 16 Oct, stale): 144 indexed, 119 not: 91 Discovered not indexed, 9 Crawled
  not indexed (supply chain, CIPD, psychology, education, economics help pages and 3 expert profiles: thin or
  similar), 17 alternate canonical (www copies, fine), 2 redirects. www redirect and canonical checked live: OK.
- Sitemap: Success, 168 found, last read 22 Oct. Manual actions and security issues: none.
- Quora (24 Oct): profile filled (credential, bio, employment, education, Lahore, 12 topics) and 2 answers live:
  How do I do Harvard referencing? (link to Harvard tool) and Harvard vs APA (links to both tools). Owner agreed:
  1 answer a day, a link in only every second or third answer. Medium account: owner creates, then Claude writes.
- Nathre (nathre.com, profile /writers/sajjad-akbarali). Article 2 submitted 28 Oct (owner yes): "طريقة حساب المعدل
  التراكمي من 5 ومن 4 بالأمثلة" at nathre.com/تعليم/طريقة-حساب-المعدل-التراكمي-من-5-ومن-4-بالأمثلة-دليل-طلاب, category
  التعليم, cover image, link to /ar/gpa-calculator, reference block (Al-Jouf University study regulations). Article 1
  ("3 أخطاء تضيّع درجات الاسايمنت") is at nathre.com/تعليم/3-أخطاء-تضيّع-درجات-الاسايمنت-ما-تعلمته-من-العمل-مع-طلاب.
  Both pages are still "noindex,follow" and missing from the profile, so they are in Nathre review (approved articles
  show "index,follow"). Article links are rel="ugc nofollow": the value is readers and brand, not link equity.
  Check again on 30 Oct; if article 1 is still pending after a week, ask Nathre support.

## AI platforms and Bing (28 Oct 2026, owner yes for "A2")
- Semrush AI responses (owner screenshot 28 Oct): 7 total; AI Overviews 5 (3 pages), AI Mode 1, Gemini 1;
  ChatGPT, Perplexity, Copilot 0. ChatGPT search and Copilot lean on the Bing index.
- Bing Webmaster Tools was already set up (sitemap submitted 10 Oct, 169 URLs discovered, last read 25 Oct) but
  Site Explorer showed only 4 indexed. URL Inspection: Harvard tool indexed; /assignment-help-uk,
  /ar/assignment-help-saudi-arabia, /ar/gpa-calculator, /blog/uk-university-grading-system "Discovered but not
  crawled". Only the homepage had ever been submitted by hand; IndexNow had never been used.
- Done 28 Oct 02:16 PKT: IndexNow POST of all 170 sitemap URLs to bing.com/indexnow (HTTP 202, key file
  /a94d7df1bc05d1cf910169daf3e7c6d6.txt is live). BWT URL Submission of 100 URLs (Arabic pages and guides, tools,
  main service pages, English guides, core services): "100 URLs submitted successfully". All 170 URLs checked live
  first (200, list identical to the live sitemap). Remaining 65 (city, subject, expert, sample pages) go in on
  28 Oct 13:10 PKT (quota 100 a day, resets 05:00 PKT); lists in scratchpad bing/day1.txt and day2.txt.
- When pages change, send their URLs to IndexNow again (same key). Re-check BWT indexed count and AI Performance
  in a week. Plan B (Arabic quick answers, tool page quick answers, sameAs profiles) waits for the owner's yes.

## Reference tool workspace (23 Oct 2026, owner asked for a MyBib-like tool)
- Harvard and APA tool pages now use src/components/tools/refs/ (ReferenceWorkspace, SourceEditor, store, exporters,
  ui). Projects in localStorage (key fizbs-ref-projects-v1, old lists migrated), Cite a: Website / Book / Journal /
  More (+ pre-formatted), one search bar with paste and Manual buttons, editor dialog (portal above the header),
  page-like list with style, font, size and sort, edit / copy / copy citation / delete, select and bulk actions,
  undo/redo, downloads (docx built in the browser, txt, RIS, BibTeX), share link (#refs= deflate + base64url).
- Lookup fixes: ISBN dedupes duplicate authors and takes Google Books author order; edition pulled out of titles;
  web pages use the last-updated year when later than the published year.
- Tests: scratchpad pw/refws.mjs (flows), pw/cite2.mjs (mocked autocite), pw/refmob.mjs, pw/refshots.mjs.
- Next ideas (not agreed): new source types (AI/ChatGPT, legislation, image, social media, podcast, interview) after
  checking Cite Them Right and APA rules; source-type landing pages; university Harvard variants via CSL; OSCOLA.

## Site audit, 22 Oct 2026 (doc: https://claude.ai/artifact/QmDKam17urtLakXR87dQ43, Fix plan table has Status dropdowns)
- Technical is clean: 168/168 pages 200, 0 duplicate titles or descriptions, 1 H1 each, self canonicals, 0 broken
  links, 0 schema errors, 27/27 redirects correct, 0 mobile overflow, 0 JS errors, Lighthouse SEO 100.
- 18 fixes, ALL "To discuss" (do not build before the owner agrees), in priority order:
  1 experts real? (24 initial-named profiles) 2 /results page decision (England contract cheating law, ASA summary)
  3 Arabic lang="ar" dir="rtl" from the server 4 named reviewer on 47 guides 5 hero LCP (homepage 4.0 s lab, render
  delay 3.2 to 3.5 s, homepage 2,967 elements) 6 backlinks 7 links to 13 weak pages 8 /academic-integrity in sitemap
  9 link Sajjad's 20 articles 10 "Hire Expert" to "Talk to [name]" 11 business registration details 12 city pages
  13 GSC export on 4 Nov + live PageSpeed + security headers 14 wording slips (coaching, professional writing, full
  dissertation, on-time delivery) 15 form em dash and promo bar copies 16 contrast and aria-labels 17 Organization
  schema 18 two descriptions over 160.
- Audit scripts in the scratchpad: audit/crawl.py (raw HTML crawl), pw/mobile_all.mjs, lh/ (Lighthouse 12.8.2).
- DONE 23 Oct night (owner: "agy ka kaam shuro karo seo ka"): items 7 (68 See also links: research question,
  intro, discussion, conclusion, SPSS test, case study, PhD email, personal statement, topic lists cross-linked,
  AR conclusion), 8 (/academic-integrity in sitemap, now 169 URLs), 10 ("Talk to [name]" on expert pages,
  "View profile" on Our Team), 14 (coaching / professional writing / full dissertation / on-time delivery reworded),
  15 (upload line without em dash; marquee repeats aria-hidden + data-nosnippet), 16 (WhatsApp and support link
  labels match visible text; badge text #735600 for contrast), 17 (Organization schema with @id, providers point to
  it; priceRange and serviceType removed), 18 (two descriptions shortened). Still open: 1, 2, 3, 4, 5, 9, 11, 13.
- all.mjs now reports 7 "BAD" pages: /academic-integrity joins the list only because it has no support form.

## City pages plan (owner approved 21 Oct 2026, after the Skyline Grow audit)
- Keep and enrich 17: London, Birmingham, Manchester, Bristol, Leeds, Glasgow, Luton, Bradford (UK, Semrush 110 to 590
  searches); Riyadh, Jeddah, Makkah, Dammam (EN + AR); Dubai.
- Merge 28 with 301 redirects: 17 UK cities with about 0 searches (Coventry, Cardiff, Derby, Edinburgh, Hull, Leicester,
  Liverpool, Middlesbrough, Newcastle, Northampton, Nottingham, Oxford, Portsmouth, Sheffield, Southampton,
  Sunderland, Wolverhampton) to /assignment-help-uk; Abha, Madinah, Qassim, Tabuk, Taif (EN and AR) to the Saudi
  country page in the same language; Abu Dhabi to /assignment-help-uae. WAIT for the owner's Search Console Pages
  export first: keep any page that already gets clicks or impressions. Update related lists, UK_CITIES (tools.ts),
  CITY_LINKS and sitemap when redirecting.
- Done 21 Oct evening: 27 thin city pages removed with permanent redirects in next.config (16 UK to /assignment-help-uk,
  Abha, Madinah, Qassim, Tabuk, Taif EN and AR to the Saudi page, Abu Dhabi to /assignment-help-uae). Liverpool kept.
  Sitemap now 168 URLs. 18 city pages remain to enrich.
- Done 21 Oct (5885699): lighter city template (no call block, payment block or their FAQs on city pages).
  Identical long sentences: Hull vs Luton 52% to 39%, London vs Manchester 24% to 14%.
- Enrich each kept page with verifiable local detail (universities with official links, their referencing
  conventions from library pages, local FAQs) and vary the price and process sentences. Target under 20% shared.
- Done 22 Oct: Manchester, Bristol, Leeds. Each got a "Referencing styles at ..." section with official library
  link cards (LandingLink now has an optional cta text, here "Official referencing guide"), 2 local referencing FAQs,
  and rewritten price, payment, office and affiliation sentences. Source check (scratchpad dupsrc.py): 0 body
  sentences shared with any other city page (only the WhatsApp prefill). Rendered check incl. menu, form, calculator
  and footer: 23 to 31% (that part is site-wide UI and cannot be varied). APA generator now also shows on Leeds.
  Facts used (all from official library pages, checked 22 Oct): Manchester Met = Cite Them Right Harvard
  (institutional, some departments differ); Univ. of Manchester = depends on School (Harvard, MLA, Vancouver common);
  UWE = Cite Them Right Harvard replaces UWE Bristol Harvard from Sept 2026; Bristol = library points to Cite Them
  Right; Bath = Harvard (Bath); Leeds = school sets style (Leeds Harvard, Leeds Numeric, MHRA, others); Leeds Beckett
  = Harvard via Quote, Unquote, Law OSCOLA, Psychology APA; Leeds Trinity = APA for UG and taught PG. Salford: no
  official source found, so no style is stated.
- Done 23 Oct: Luton (Bedfordshire library gives Cite Them Right Online: Harvard, APA, OSCOLA, IEEE; no single
  style stated) and Bradford (University of Bradford has its own Harvard guides, "official style in use at
  Bradford"; Bradford College library points to Cite Them Right for Harvard and APA). Referencing section, link
  cards, 1 local FAQ each, shared sentences rewritten (source check: 0 shared body sentences).
- Done 23 Oct evening: London (UCL no standard style; Westminster Cite Them Right Harvard, law OSCOLA, psychology APA;
  Middlesex MDX Harvard, IEEE, APA, OSCOLA, Chicago; Greenwich library points to Cite Them Right) and Birmingham
  (UoB iCite: a version of Harvard adopted as standard; BCU: Harvard main, Cite Them Right Harvard newest, BCU
  Harvard guide too; Newman Harvard based on Cite Them Right, OSCOLA law, APA for MSc Clinical Applications in
  Psychology; Aston and UCB not verified, so no style stated). 2 FAQs London, 1 Birmingham.
- Done 23 Oct night: Glasgow (UofG no single style, guides incl. Harvard Leeds; GCU Cite Them Right Harvard with
  APA psychology, IEEE engineering, Chicago history, OSCOLA law; Strathclyde own Strathclyde Harvard guide) and
  Liverpool (UoL library supports Cite Them Right; LJMU switched from Harvard LJMU to Cite Them Right from 2024/25;
  Hope has its own Liverpool Hope Harvard guides 2026). UWS and Edge Hill not verified, so no style stated.
- Next to enrich: Saudi cities (EN + AR: Riyadh, Jeddah, Makkah, Dammam), Dubai.
- Request Indexing backlog (owner, 23 Oct 18:51: earlier lists not done yet). ONE running list, give only the next
  10 each morning, skip any URL that shows "URL is on Google" or "Indexing requested". Done: /ar/blog/what-is-an-assignment.
  Batch 1 DONE 23 Oct 19:27 except grading system (quota exceeded): /assignment-help-london, /assignment-help-birmingham, /assignment-help-manchester, /assignment-help-bristol,
  /assignment-help-leeds, /ar/assignment-help-saudi-arabia, /tools/harvard-referencing-generator,
  /blog/how-to-email-a-phd-supervisor, /blog/quantitative-vs-qualitative-research, /blog/uk-university-grading-system.
  Batch 2 DONE 24 Oct 02:30: requested /blog/uk-university-grading-system, /assignment-help-luton,
  /assignment-help-bradford, /ar/dissertation-help-saudi-arabia; already on Google: questionnaire, graduation,
  /ar/autocad-help, /law-assignment-help, /spss-help, primary-vs-secondary, degree calculator, harvard guide,
  literature review guide, /ar/assignment-help-riyadh. Extra requests (not on Google): /tools/word-counter,
  /blog/how-to-write-a-dissertation, /ar/blog/how-to-write-a-research-proposal,
  /blog/how-to-paraphrase-and-avoid-plagiarism, /blog/dissertation-methodology-guide,
  /blog/how-to-structure-a-university-essay (10 requests used on 24 Oct).
  Batch 3 (next, inspect first): the other "Discovered" guides: computer-science, finance-accounting, marketing,
  nursing dissertation topics, gibbs-reflective-cycle, dissertation-introduction, research-question,
  human-vs-ai-academic-writing, uk-masters-personal-statement, /ar/blog/how-to-write-an-abstract,
  /ar/blog/theoretical-framework-and-literature-review, /ar/thesis-help, /ar/mba-assignment-help, then Saudi city pages.
  UPDATE 24 Oct (stage 3, T5, owner rule: request only after a real fix; stage 2 fixed lang/dir on all Arabic pages):
  /ar/assignment-help-jeddah requested 24 Oct (was "URL is unknown to Google"); quota then exceeded.
  Request on 25 Oct, these 4 only: /ar/assignment-help-dammam (unknown to Google), /ar/phd-admission-scholarship-help,
  /ar/thesis-help, /ar/blog/how-to-write-an-abstract (all "discovered, not indexed"). Already indexed on 24 Oct:
  /ar/mba-assignment-help, /ar/blog/theoretical-framework-and-literature-review, so drop them from batch 3.
  www: Googlebot still gets 200 on www URLs (Hostinger Boston edges send Host without www); escalated to Hostinger
  CDN/engineering on 24 Oct. Recheck with the live test on a www URL before any www-related requests.
  UPDATE 24 Oct afternoon: test with the CDN off (13:08) still gave 200 to Googlebot from LiteSpeed (no x-hcdn header),
  so the origin, not the CDN, passes www to the app as the main domain. Google has indexed the www copy of
  /ar/blog/how-to-write-an-abstract and chose it as canonical. Hostinger (Angela) is checking a server-level 301, or
  passing the original host to the app. CDN back on 13:20. When they say done: live test on that www URL (expect a redirect).
  FIX 24 Oct 15:43 (owner approved "rasta A"): Hostinger (Linas) said no server-level redirect on this hosting.
  www now points away from Hostinger to a tiny Netlify redirect site (team FIZBS, Netlify account jnaeem672@gmail.com,
  project tangerine-puppy-920752, file _redirects: /* https://fizbusinessolutions.com/:splat 301!; source in
  scratchpad only, 2 files). DNS at Hostinger (hPanel): CNAME www -> tangerine-puppy-920752.netlify.app (was
  www.fizbusinessolutions.com.cdn.hstgr.net), CNAME go -> same (Netlify needs a non-www primary domain), TXT
  subdomain-owner-verification = Netlify ownership value. Main domain, MX, SPF, DKIM untouched. Netlify Let's Encrypt
  certificate for go and www, auto-renews. ROLLBACK: set CNAME www back to www.fizbusinessolutions.com.cdn.hstgr.net.
  CHECK in each daily routine for 2 weeks: www CNAME still points to Netlify (Hostinger CDN may rewrite it), and the
  GSC live test on a www URL shows a redirect.
  ONE-TIME on 25 Oct (owner said yes on 24 Oct, 14:34): in the 11 AM routine, re-run the PageSpeed 5-run test with the
  same method as 24 Oct (/ar/student-services, /ar/assignment-help-saudi-arabia, /ar, /ar/assignment-help-riyadh,
  /ar/dissertation-help-saudi-arabia; 5 interleaved runs, mobile and desktop, medians; count runs with FCP 3.4 s or more).
  Compare with the 24 Oct morning baseline and afternoon results (Stage 4 table in the plan doc) and report.
  GSC Request Indexing gave "Oops! Something went wrong" on 22 Oct night (Google side); sitemap status Success,
  last read 22 Oct, 168 discovered, so unrequested pages still get found through the sitemap.
  No invented results or reviews.
  www RECHECK 24 Oct 16:19: browsers already get the 301 (www -> main domain), and Google Public DNS returns the
  Netlify CNAME (TTL 300). Googlebot's live test still reached the Hostinger CDN (hcdn headers, 200): Google's own
  DNS cache. Re-run the live test on https://www.fizbusinessolutions.com/ar/blog/how-to-write-an-abstract on 25 Oct;
  when it shows the redirect, request indexing of the non-www abstract URL (already in the 25 Oct batch below).
  WEAK PAGES (owner said yes 24 Oct, live 24 Oct): the 8 "Crawled - currently not indexed" pages got richer content
  (worked examples, subject sections and FAQs): /supply-chain-logistics-assignment-help, /economics-assignment-help,
  /education-assignment-help, /psychology-assignment-help, /cipd-assignment-help, /experts/nadia-s, /experts/clara-v,
  /experts/hadia (Taif already redirected). Live check 24 Oct 16:35: all 8 show the new sections (200, Ads tag on).
  "Start new validation" clicked 24 Oct (9 pending). URL inspection 24 Oct: supply chain, economics, psychology and
  CIPD are ALREADY "URL is on Google" (the report data was from 16 Oct), so no request needed for them. NOT on Google:
  /education-assignment-help, /experts/nadia-s, /experts/clara-v, /experts/hadia. Request quota was used up on 24 Oct
  ("Quota Exceeded"), so on 25 Oct request these 4 plus the 4 Arabic URLs above (8 in total).
  Borderline pages for later (owner: after these 9): assignment-help-uae, project-management, othm-athe, hnc,
  hnd-hnc, cmi, assignment-help-usa, hrm.
  25 Oct (21:50 PKT, the 11 AM routine reached the chat only when the owner wrote at 21:46): indexing REQUESTED for
  /education-assignment-help, /experts/nadia-s, /experts/clara-v, /experts/hadia, /ar/assignment-help-dammam,
  /ar/phd-admission-scholarship-help (was "unknown to Google"), /ar/thesis-help (was "unknown to Google"); 7 done,
  no quota error. NOT requested: non-www abstract (waits for the www redirect). www live test 25 Oct 16:48 GMT still
  200 from hcdn bos-edge9, although Google Public DNS (also with a US client subnet) returns the Netlify CNAME, so
  Googlebot is still on old DNS. Recheck 27 Oct; if still hcdn after a week, ask Hostinger whether their DNS or CDN
  still answers www for Google. Page indexing report still dated 16 Oct (119 not indexed / 144 indexed). Sitemap
  read 24 Oct, Success, 169. Performance 17 to 23 Oct: 18 clicks, 3.2K impressions, CTR 0.6%, avg position 26.2,
  impressions rising fast (about 1.1K on 23 Oct). Biggest cluster: Arabic "meaning of assignment" queries
  (اسايمنت بالانجليزي 186 impr pos 6.4, assignment معنى 87, اسايمنت 81, ...) at positions 4 to 9 with almost no
  clicks: proposal = better title and meta for the page that ranks (owner to approve first).
  UPDATE 25 Oct 22:45: the page is /ar/blog/what-is-an-assignment, published 20 Oct, so the data covers only its
  first 3 to 4 days, and "meaning" searches are often answered on Google itself. Title already targets
  "اسايمنت بالانجليزي". Recommendation: no title change yet; re-check CTR on 8 Nov with 2 weeks of data.
  PSI 5-run test DONE 25 Oct 22:10 to 22:40 (scratchpad evidence/psi-production-2026-10-25.csv and
  psi-medians-24-vs-25-oct-2026.csv). CLS 0 on every run (fix holds). Desktop medians 96 to 99. Mobile medians:
  student-services 84, Saudi 85, Riyadh 83, dissertation 86, /ar 67. 7 of 25 mobile runs had FCP 3.4 s or more
  (slow server response; /ar 3 of 5). Live headers show x-hcdn-cache-status DYNAMIC, so the CDN is not caching
  the HTML: next speed item = X11 (HTML caching at the CDN), owner to approve first.
  CORRECTION 25 Oct 23:00 (X11 check): the CDN DOES cache HTML on the main domain (x-hcdn-cache-status HIT, age up
  to 26 h; DYNAMIC was only on the www host). hPanel has no edge TTL or HTML cache setting (Hostinger docs: only
  on/off, purge, image and TLS options). Today's 5 pages were tested AT THE SAME TIME, unlike 24 Oct. Run one at a
  time, /ar gave FCP 1.7, 1.7, 1.7, 1.7, 2.3 s (scores 84 to 86, TTFB 250 to 340 ms), so the slow runs came from
  5 parallel requests: the Hostinger Node server answers slowly under parallel load (one Googlebot request also
  showed x-hcdn-upstream-rt 3.2 s). No X11 code change. Remaining mobile lever: LCP element render delay about
  1 s (render-blocking CSS/JS), item T7, owner to approve first. Future PSI tests: one page at a time.
  T7 DONE 25 Oct (owner said "Haan, live karo", 23:2x): framer-motion animation features, floating WhatsApp,
  floating discount, scroll-to-top and cookie notice now load after the first paint (src/lib/afterFirstPaint.ts,
  components/DeferredWidgets.tsx, Providers async features). Local mobile Lighthouse, 3 runs, median before -> after:
  /ar LCP 3.5 -> 3.4 s, score 83 -> 87; /ar/student-services 3.5 -> 3.2 s, 85 -> 88; psychology 3.7 -> 3.7 s,
  86 -> 87; English home 3.8 -> 3.7 s, 79 -> 85 (TBT 380 -> 220 ms). experimental.inlineCss was tried and made it
  slower, so not used. Bigger step left (owner to decide): replace framer-motion with CSS animations.

## Saudi buyer signal (26 Oct 2026, 03:45 PKT)
- Owner: a client from Saudi Arabia came on 25 Oct. GSC, Country = Saudi Arabia, 28 days (data only to 23 Oct):
  2 clicks, 293 impressions, avg position 31.2. The only query with a click: "مكتبة خدمات الطالب" (6 impr, pos 8.3),
  landing /ar/student-services (1 click, 15 impr, pos 11.6). Other Saudi pages: /ar/gpa-calculator 78 impr pos 67,
  /ar/blog/what-is-an-assignment 55 impr pos 7.2, Harvard tool 25 impr pos 65. Re-check 27 or 28 Oct when 25 Oct
  data arrives, to see the client's query.
- So the "مكتب/مكتبة خدمات الطالب" cluster can bring buyers (corrects the 24 Oct view that it is mostly print shops).
  Proposed (owner to approve): strengthen /ar/student-services with مكتبة لخدمات الطالب (9,900), مكتبة خدمة الطالب
  (3,600), مركز خدمات الطالب (1,900), a "رقم مكتب خدمات طلابية" section with the WhatsApp number, a "near me" FAQ
  (we are online, all Saudi cities, no printing), and add خدمات الطالب الرياض (480 + 480) to the Riyadh page.
  Then the rest of the 26 Oct keyword list (SPSS, dissertation, thesis, guides). Keyword coverage script:
  scratchpad kw/coverage.py. No keyword stuffing: 1 to 3 natural uses each.
- DONE 26 Oct 04:0x (owner "yes"): 4 Saudi pages live with these keywords: /ar/student-services, /ar/assignment-help-riyadh
  (H1 now starts with خدمات الطالب في الرياض), /ar/assignment-help-saudi-arabia (section + FAQ on مواقع لحل الواجبات,
  حل واجبات انجليزي heading; title and H1 unchanged), /ar/dissertation-help-saudi-arabia (رسائل الماستر, بحث تخرج,
  الرسالة الجامعية). Request indexing for the 4 URLs. Next from the list (owner to approve): SPSS, thesis, guides.
  Live check 04:06: all 4 show the new text (200). Indexing REQUESTED 26 Oct 04:10 for all 4 (all were already
  "URL is on Google"; no quota error).
- Owner, 26 Oct 04:06: Google Ads are not running now. Do not check or report the Ads tag any more. Leave the tag
  and conversion code in the site as they are (do not remove them unless the owner asks).

## Search Console, last 3 months (export of 21 Oct 2026 in marketing/seo/search-console/)
- Data starts 8 Oct. Impressions per day 3 to 179 (rising); 10 clicks in total; 1,103 impressions; average position 52.
- 30% of impressions show www URLs although next.config redirects www to the main domain: owner to check that
  www.fizbusinessolutions.com/about changes to fizbusinessolutions.com/about in the browser.
- City decision from this data: also KEEP Liverpool ("assignment help liverpool" 10 impressions in 12 days). Merge
  pages had 0 clicks and 4 or fewer impressions (Sheffield 4, Nottingham 2, Madinah 1, ar Taif 1), so merging is safe.
- Fastest clicks (position 5 to 27 with impressions): quantitative-vs-qualitative-research (5.5, query "5 examples
  of qualitative and quantitative" at 4.3), uk-university-grading-system (57 impressions, 26.7), swot-and-pestle (17),
  how-to-email-a-phd-supervisor (17.7; "follow up email to potential phd supervisor" at 47), business-dissertation-
  topics ("business dissertations" 17.9), hrm-dissertation-topics (19), thematic-analysis-guide (10.8),
  ar how-to-write-an-abstract (11.6). Biggest guide by impressions: primary-vs-secondary-research (115, at 62).

## Backlinks routine (from 21 Oct 2026)
- 23 Oct 19:38: owner will do the Backlink Kit himself in 7 days (24 to 30 Oct; doc plan renamed "7-day plan").
  Day 1 LinkedIn page + Facebook/Instagram text; Day 2 YouTube + X; Day 3 Pinterest (claim code to Claude) + Bing
  Webmaster import; Day 4 Trustpilot + ask 5 clients for honest reviews; Day 5 Saudi member Haraj, Mstaml, OpenSooq
  + Crunchbase; Day 6 Medium + Quora (Claude drafts the Medium article and 2 Quora answers before 29 Oct);
  Day 7 Arabic LinkedIn article + Issuu PDF (Claude prepares). Claude adds each live profile to SOCIAL_URLS and
  schema sameAs, and checks the Link Log on Mon 26 Oct and Fri 30 Oct. Remind him in the daily routine.
- 23 Oct: owner had 4 guest posts placed (britishbusinessblog.co.uk, anadolukobi.web.tr, designingbuildings.co.uk
  user page, allcleanandclearuk.mn.co). Checked: british and anadolukobi live with dofollow links to the Harvard tool
  and /assignment-help-uk (anchors "Harvard tool", "UK assignment help"); both are open mixed-topic sites, low value.
  designingbuildings user page redirects to the wiki home (no link). mn.co not checkable (blocked in Chrome).
  Logged in the Backlink Kit Link Log. Advice given: no more posts on open guest-post sites; vary anchors (brand,
  URL); not the cause of the 23 Oct impression rise (that came from Arabic guides).
- The owner's doc "FIZBS Backlink Kit" (Claude docs) holds the business details, EN/AR descriptions, the 5 link
  pages with anchors, 12 platforms, Saudi listing ads, content ideas, a 3-week plan and the Link Log table.
- Every Monday: read the Link Log in that doc, open each new row's link, check the link to fizbusinessolutions.com
  exists and whether it is dofollow or nofollow, set the Status dropdown, and tell the owner.
- Monthly: compare Search Console Links export and Semrush referring domains with the month before.
- When the owner sends new profile links, add them to SOCIAL_URLS (src/constants/social.ts) for the schema sameAs.

## Working rule (owner, 24 Oct 2026 03:49, most important)
- First agree the FINAL plan with the owner. Make no change to the site or its files until he says "yes do it"
  for that plan. A general "go ahead" or "heavy SEO" is not approval for new changes found later: show each new
  change in the plan first. Raise problems yourself (Monday self-audit), but fix them only after his yes.
- Pending since 24 Oct: branch seo/ar-buyer-keywords-2026-10-24 (Arabic homepage as brand page, service cards
  linking to money pages, in-text buyer links in 5 Arabic guides, "مكتبة لخدمات الطالب" on student services).
  Not merged or live; waiting for his yes. Google Ads tag question (remove it, or keep and stop mentioning it)
  also waiting for his answer.
- Keyword intent correction (owner, 24 Oct): "مكتبة لخدمات الطالب" / "مكتبة خدمة الطالب" mostly means the print and
  stationery shop near a university, not assignment buyers. Buyer keywords: مكتب خدمات الطالب 1,300 (KD 12),
  مكتب خدمات طلابية 480 (KD 11), مشروع تخرج, رسالة ماجستير, SPSS. "حل واجبات" 9,900 is largely school homework.
  Saudi buyers also use X, WhatsApp/Telegram groups, Snapchat and Haraj.

## Standing rules for every page
- No fake reviews, ratings or testimonials. No guarantees. Never "plagiarism-free", "zero AI", "AI-free",
  "free revisions" or "100% original". No em or en dashes. Avoid the words "coaching" and "ethical".
- Use help, support and guidance wording, never "writing service". Do not claim authorship for experts.
- Dissertation pricing has no maximum since 20 Oct 2026. Never mention a £350 / 1,750 riyal cap.
- Arabic proofreading: offer Arabic and English, say the team checks before delivery, no claims of Arabic linguists.
- Never touch Google Ads tracking or conversions. Test before every push.

## Task A: "Calculator Redesign" (DONE 20 Oct 2026: Base design live in src/QuoteCalculator.tsx; chat version not built)

The owner liked the "Base" design and "Idea 1: Chat with FIZBS" from the design canvas
(https://claude.ai/artifact/W35cGULR2sqdqwdWivfeov).

- Base design: icon cards for type of work, pill switch for level, thick word slider with an emoji on the
  handle (📝 / 📚 / 🎓) and a moving label showing words and price, deadline cards, then the "Your estimate"
  block in place of the first order box (big price, struck old price, "You save", breakdown, first order
  switch, WhatsApp button) with a small happy student illustration.
- Idea 1: the same questions as chat bubbles, price shown as the last message, "Send my answers on WhatsApp".
- Still to decide: Base only, Chat only, or both combined. Colours: blue was the reference.
- Must work on English (GBP), Arabic (SAR) and UAE (AED) pages and on mobile. Keep the WhatsApp
  conversion tracking exactly as it is.

## Task B: "Semrush SEO Plan"

### Saudi (Arabic), biggest opportunity, competitors are weak
Done 20 Oct: items 1 to 4 and خطوات البحث العلمي. Next (owner agreed order 20 Oct): عمل استبيان guide (720, KD 29), تدقيق لغوي page (590, KD 19; Arabic and English, say the team checks before delivery, no claims of Arabic linguists), اتوكاد in the AutoCAD Arabic title (5,400 x 2), English Java (320, KD 14) and MATLAB (480, KD 22) assignment help pages, then عرض بوربوينت (1,600), الماجستير عن بعد (2,400), فهرس البحث.
1. Move /ar/student-services to the "مكتب ومكتبة خدمات الطالب أونلاين" cluster (about 18,000 buyer searches):
   مكتبة لخدمات الطالب 9,900 (KD 20), مكتبة خدمة الطالب 3,600, مركز خدمات الطالب 1,900, مكتب خدمات الطالب
   1,300 (KD 12), مكتبة خدمات الطالب 720 (KD 11), مكتب خدمات طلابية 480 (KD 11). Add a "رقم مكتب خدمات طلابية"
   section with the WhatsApp number. Note: "خدمات طلابية" itself is dominated by university portals.
2. Riyadh page: add "خدمات الطالب الرياض" (480 + 480, KD 10 to 21).
3. New guide "ما هو الاسايمنت" (اسايمنت 1,300 KD 11, معنى اسايمنت 480 KD 10, اسايمنت بالانجليزي 320), with an SEU section.
4. New guide "خاتمة البحث" (خاتمة بحث 720 KD 11, خاتمة للبحث 480 KD 11, خاتمة 1,300).
5. More guides: فهرس البحث (390 + 210), خطوات البحث العلمي (590, KD 13), الماجستير عن بعد في السعودية (2,400 x 3, KD 12 to 17, needs careful research).
6. Owner: Haraj listing and LinkedIn company page (both rank on page 1 for مكتب خدمات طلابية).

### UK
7. Strengthen /tools/harvard-referencing-generator: "harvard citation generator" 6,600 (KD 13), now position 77.
   Bulk check 20 Oct: "harvard referencing generator" 22,200 (KD 42) and "harvard citation generator" 8,100 (KD 42) in the UK.
8. New pages: MBA dissertation help (390, KD 16), leadership assignment help (320, KD 15), statistics
   assignment help (720, KD 34), assignment help Cambridge (170, KD 9). Law page: criminal, company and
   corporate law sections (KD 7 to 9).
9. Owner: complete the Google Business Profile and ask real clients for reviews. The UK #1 site
   (uk-assignments.com) wins "assignment help uk" with only 73 referring domains, helped by the Maps pack.

### Keyword data (Semrush bulk checks, 20 Oct 2026, raw files in marketing/seo/semrush/)
Format: monthly searches (KD). No KD means Semrush had no difficulty score yet (usually easy).

Saudi, services and technical (sa_bulk_services-technical.csv):
- Tools people learn (page title words, not new pages): اكسل 27,100 (33), بايثون 14,800 (52), اتوكاد 5,400 and أوتوكاد 5,400, ثري دي ماكس 170 (19).
- Pages and guides: الماجستير عن بعد 2,400, عرض بوربوينت 1,600 (36), عمل استبيان 720 (29), تدقيق لغوي 590 (19),
  خطوات البحث العلمي 590 (13, done), منهج البحث 320, رسالة دكتوراه 210 (12), فهرس البحث 210, الاطار النظري 110 (11),
  الدراسات السابقة 90, خدمات الطالب جدة 70.

Saudi, research topics (sa_bulk_research-topics.csv):
- كتابة تقرير 480 (23), بحث تخرج 320 (12), كتابة مقال 260 (27), عرض تقديمي 210 (46), شرائح بوربوينت 170 (40),
  أدوات البحث العلمي 170, توثيق apa 170 (13), معامل ارتباط بيرسون 170 (16), مشكلة البحث 140 (11),
  كيفية عمل استبيان 110 (27), استبيان الكتروني 90, الفا كرونباخ 90, نموذج خطة بحث 90.
- 40 or less: الإحصاء الوصفي, توثيق المراجع, ملخص البحث, عينة البحث, صدق وثبات الاستبيان, تحليل البيانات spss.
  Use these as sections inside bigger guides, not as their own pages.

UK (uk_bulk_new-pages.csv):
- harvard referencing generator 22,200 (42), reference generator 22,200 (59), harvard citation generator 8,100 (42).
- statistics assignment help 720 (34), matlab 480 (22), mba dissertation help 390 (16), java 320 (14),
  leadership 320 (15), criminal law 260 (9), company law 210 (9), assignment help cambridge 170 (9),
  last minute assignment help 170 (22).
- Hard, skip for now: dissertation help uk 480 (52), proofreading services uk 260 (47), essay help uk 210 (68).

US (us_bulk_new-pages.csv), for the English pages only, no US targeting:
- reference generator 14,800 (82, too hard), harvard citation generator 1,600 (39), harvard referencing generator 880 (45),
  statistics assignment help 720 (22), java 320 (28), matlab 260 (31), mba dissertation help 90 (3).
- So statistics, Java, MATLAB and MBA dissertation pages get searches from both the UK and the US.

Second bulk check, 20 Oct 22:40 (sa_bulk_list1-99.csv and uk_bulk_list2-95.csv):
- Saudi buyers: حل واجبات 9,900 (no KD), حل واجبات انجليزي 320, رسالة ماجستير 480 (16), تحليل احصائي 140 (15), محلل احصائي 70.
- Saudi presentation cluster about 7,000: برزنتيشن 3,600 (30), عرض بوربوينت 1,600 (36), قوالب بوربوينت 1,000 (28),
  عرض تقديمي جاهز 480 (44), بوربوينت جاهز 390 (17), عمل بوربوينت 110 (33).
- Saudi questionnaire cluster: استبيان قوقل 6,600 (41, people want Google Forms), مقياس ليكرت 1,300 (23), نموذج استبيان 880 (32),
  عمل استبيان 720 (29), كيف اسوي استبيان 480 (34), طريقة عمل استبيان 210 (30), استبيان جاهز 140 (21), اسئلة استبيان 110 (16).
- Saudi proofreading cluster about 3,450: مدقق لغوي 1,000 (26), تدقيق املائي 880 (28), تصحيح لغوي 720 (24), تدقيق لغوي 590 (19), مدقق املائي 260 (18).
  Many of these people want a free spell checker; our page is a human checking service, so say that clearly.
- Saudi distance master's cluster about 5,000: الماجستير عن بعد 2,400, ماجستير تنفيذي 1,300, ماجستير عن بعد معتمد في السعودية 880 (13),
  جامعة الملك عبدالعزيز 260 (24), جامعة الملك فيصل 260 (18), ماجستير ادارة اعمال عن بعد 170 (9). Needs careful, checked facts.
- Saudi guides: مشروع تخرج 1,000 (14) and مشاريع تخرج 1,000, مقدمة بحث 1,000 (19), نموذج تقرير 720 (15), طريقة كتابة تقرير 210 (23),
  مناهج البحث العلمي 390 (18), انواع البحث العلمي 210 (20), المنهج الوصفي 170 (20), مراجع البحث 260 (18), فهرس المحتويات 110 (28).
- Saudi engineering: ماتلاب 1,000 (61, too hard), ريفيت 590 (17), مخططات اوتوكاد 210, تعلم اوتوكاد 140, رسم اوتوكاد 140 (27).
- Saudi cities for خدمات الطالب: almost zero (Tabuk 20, Abha 10). Do not build more city pages.
- UK Harvard cluster about 80,000: harvard reference generator 40,500 (46), harvard referencing generator 22,200 (42),
  harvard citation generator 8,100 (42), harvard style referencing generator 4,400 (41), harvard referencing website 2,900 (41),
  harvard referencing tool 1,000 (41), free 480 (40), cite them right harvard generator 320 (41). Our tool already ranks 42 to 82 for these.
- UK OSCOLA (law referencing), low KD: oscola referencing 5,400 (16), oscola referencing generator 2,400 (22), oscola citation generator 1,900 (28).
- UK tools: university grade calculator 4,400 (32), degree classification calculator 720 (23), apa citation generator 2,900 (60),
  apa referencing generator 1,300 (50), referencing generator 1,600 (46).
- UK services, easy (KD 15 or less): statistics dissertation help 210 (4), tort law 140 (4), cmi 110 (6), contract law 110 (9), sql 170 (11),
  law dissertation help 390 (12), spss assignment help 480 (14), cipd level 5 110 (14), law essay help 210 (15).
- UK services, medium: law 880 (40), nursing 880 (49), accounting 720 (30), programming 720 (47), cipd 720 (43), marketing 590 (19),
  finance 590 (26), mba 590 (36), project management 590 (32), python 480 (23), computer science 480 (28), healthcare 390 (17), btec 260 (19).
- UK cities: York, Reading, Swansea, Brighton all 0; Aberdeen 50. Do not build more city pages.

### Priority (owner decided 20 Oct night: start item 1 "Quick wins" on 21 Oct morning;
### Saudi title wording "مساعدة في حل الواجبات", not plain "حل واجبات جامعية")
1. Quick wins on pages that already exist (titles, headings, a few new sections): Harvard generator (target "harvard reference
   generator"), degree calculator ("university grade calculator"), Saudi assignment page ("حل واجبات" in help wording),
   graduation project guide ("مشروع تخرج", "مشاريع تخرج"), ar-thesis-help ("رسالة ماجستير"), spss-help ("spss assignment help",
   "statistics dissertation help"), law page (law dissertation, law essay, tort, contract), ar-autocad-help (اتوكاد, ريفيت).
2. استبيان guide with مقياس ليكرت and a Google Forms section.
3. OSCOLA referencing generator tool plus guide (UK law students, links to the law page).
4. Arabic presentation page (برزنتيشن, عرض بوربوينت).
5. تدقيق لغوي page. 6. الماجستير عن بعد guide. 7. كتابة تقرير guide. 8. مناهج البحث العلمي guide.
9. English Java, MATLAB, statistics assignment help, MBA dissertation help pages.

### Season (from the Trend column of the bulk exports, assumed Oct 2025 to Sep 2026, busiest month = 100)
- Saudi, 67 student keywords: Oct 95, Nov 90, Dec 81, Jan 84, Feb 66, Mar 76, Apr 41, May 100, Jun 75, Jul 55,
  Aug 32, Sep 47. Busy Oct to Jan and May; quiet Apr (Eid holidays) and Aug (summer).
- UK, 55 service keywords: busy Nov to Mar (peak Feb 100); Apr to Sep about 56 to 68.
- UK Harvard tool keywords: peak Jan 100, also Dec 69 and May 76; low Aug to Nov (22 to 29).
- Use: publish or refresh pages 6 to 8 weeks before a peak (Saudi: by March for May, by August for October;
  UK: by November for Jan to Feb; Harvard tool before December). Check 5 years in Google Trends to confirm.

### Competitor review (20 Oct 2026, doc "FIZBS Competitor Review: Saudi Arabia and UK" in the owner's Claude docs)
- Saudi (Sanad, Wagibat, Ejada, Al-Manara, Emtiyaz, Services Researcher, Al-Daam, SciGuide, Haraj sellers, Khamsat):
  none shows prices; most run from Egypt (+20 WhatsApp); traffic mostly from Blackboard guides. Ejada ranks #2 for
  مكتبة لخدمات الطالب and #3 for ماجستير عن بعد with simple posts.
- UK (UK-Assignments, Native, New, UK Assignment Help, Locus, Assignment Master, Global, Assignment Desk, Students AH,
  Assignment Experts): all sell on AI-free, plagiarism-free and 50 to 60% off banners; prices from about £32 to £68
  per 1,000 words where shown; FIZBS (£20) is the cheapest. Many sell finished work, which is an offence in England
  since the Skills and Post-16 Education Act 2022, so keep the help-and-guidance wording.
- Backlink Gap exports (20 Oct, files backlink-gap_*.csv): Saudi competitors' linking sites are 81 to 100% junk
  (Authority Score 5 or less): Al-Manara 2,508, Ejada 1,134, Talomest 912, Wagibat 550. UK: MyAssignmentHelp 20,677,
  Native 6,693, UK Assignment Help 6,012, Locus 2,781, UK-Assignments only 310 (yet #1). Free, rule-safe sources seen
  in their links: Yell, Scoot, Hotfrog, Central Index (UK listings, need a UK address), Crunchbase, GoodFirms,
  Medium, Substack, Issuu. Not yet checked: Sanad, Al-Daam, Assignment Master, Emtiyaz, Services Researcher,
  SciGuide, New, Global, Assignment Desk, Students AH, Assignment Experts.

### Our own site in Semrush (Domain Overview, 20 Oct 2026)
- Saudi database: NO DATA (Semrush shows no Saudi rankings for us yet). Use Google Search Console (Performance,
  country Saudi Arabia) for real Arabic queries and positions; Position Tracking (10 Saudi keywords) from 21 Oct.
- Keywords by country: UK 34%, US 21%, Australia 10%, Canada, Sweden, South Africa 3% each, UAE 3%.
- US positions (us_fizbs-positions.csv, 13 rows): "primary research versus secondary research" 32 (260),
  "how to write literature review for research proposal" 38, Harvard generator terms 75 to 90.
- Backlinks: 61 links from 28 domains. The top ones are spam from link-selling sites (.xyz pages, anchors like
  "the niche edits for fizbusinessolutions.com boosted traffic by 150%"). They look like automated spam that link
  sellers put on many sites. Unless someone bought them, ignore them; no disavow unless Search Console shows a
  manual action.

### Backlinks
Competitor backlinks are almost all spam (score 2 to 5, auto-generated sites). Do not buy or copy them.
Real links only: LinkedIn, Haraj, Business Profile, education blogs, and the GPA calculator and Harvard
generator as tools people link to.

## WhatsApp opening message (27 Oct 2026, owner "yes", live 27 Oct ~16:00 PKT, merge 26db720)
- A Dammam lead (26 Oct night, Saudi number) sent the Dammam page's prefill with every field empty, then went quiet
  after 4 messages and 2 late calls (lesson: one message, then wait; no calls at night unless the client asks).
- Owner asked for one simple line everywhere: English "Hello FIZBS, I would like to discuss my assignment." and Arabic
  "مرحبًا FIZBS، أرغب في مناقشة واجبي." on all landing, tool, blog, sample, expert, team, header and footer links.
  Call buttons: "...book a WhatsApp call to discuss my assignment". The price calculator keeps its filled-in estimate.
- Trade-off accepted: WhatsApp messages no longer show which page a lead came from (form emails still do).
- Search Console, Saudi Arabia, 19 to 25 Oct: 3 clicks, 484 impressions, pos 23.7. Clicked query visible: مكتبة خدمات الطالب
  (to /ar/student-services). The 24/25 Oct click (the 25 Oct client) is an anonymised query; 24/25 Oct impressions led by
  اسايمنت بالانجليزي, مكتبة خدمات الطالب, خدمات طلابيه قريبه من موقعي. The Dammam page has no Saudi impressions yet.
- Search Console last 24 h (checked 27 Oct 16:10 PKT): 8 clicks, 1.46K impressions, avg position 12.6 (23 Oct: 759 / 4 / 18.8;
  24 Oct: 723 / 3 / 20.2). Clicks: uk-university-grading-system 3 (383 impr; queries master's degree with merit, merit masters,
  how much is a distinction), ar what-is-an-assignment 2 (592), questionnaire 1, SWOT 1, business report 1. Countries: Egypt 486,
  UK 329, Saudi 95 (pos 9.3; اسايمنت بالانجليزي, حساب المعدل, خدمات طالب قريبه من موقعي 9, مكتبة خدمات طالب 11), US 53, Jordan 48.
  Idea for owner: Master's merit/distinction section on the UK grading guide (rising queries).

## UK pages review (27 Oct 2026, doc "FIZBS UK Pages Review, 27 October 2026" in the owner's Claude docs)
- UK, Search Console 3 months: 944 impressions, 4 clicks, CTR 0.4%, avg position 45.9 (rising fast in the last 10 days).
- Index (report updated 23 Oct): 175 indexed, 97 not. 24 UK pages not indexed: Leeds ("URL is unknown to Google" on 27 Oct),
  education (crawled, not indexed), business, marketing, finance, nursing, computing, engineering subject pages, coursework,
  case study, proofreading, thesis, literature review, methodology, data analysis, Excel, research proposal service pages,
  7 guides (CS, finance, nursing topics, Gibbs, dissertation intro, research question, human vs AI). NVivo unknown.
  Cause checked 27 Oct: all are 200, self-canonical, no noindex, in the sitemap, and already linked from the homepage,
  /services and guides (Leeds is even in the footer). So it is Google's crawl priority (new site, few external links,
  27 to 28% repeated sales text), not missing links.
- Branch indexing-fix-uk-2026-10-27 (1f142cd, NOT live, waits for owner yes): lighter template (no WhatsApp call and
  pay-half blocks or their 2 FAQs) on English subject, service and qualification pages; full template kept on
  assignment-help-uk, dissertation-help-uk, Saudi, UAE, USA, MBA, PhD admission and Arabic pages. Stuck pages go from
  64 to 70% unique to 80 to 88%, template text 27% to 16%. /assignment-help-uk now links to 14 subject and 16 service
  pages, /dissertation-help-uk to 10 research services. all.mjs BAD 7 (baseline), 0 broken links.
- Indexing requests (Search Console) for the 24 pages: not started yet, Chrome disconnected 27 Oct 17:40 PKT.
- Template text (sentences on 10+ pages): subject/service/qualification pages 27 to 28%, city pages 15%, guides 13%.
  Unique: HND/HNC 50%, HNC 47%, CMI 51%, OTHM 47%, project management 46%, HRM 52%.
- /assignment-help-uk: only query in 3 months is "mfrd assignment help" (19 impr, pos 76.6); MFRD page itself 1 impression.
  "assignment help uk": 0 impressions. City pages rank 66 to 86 (London 0 non-www impressions, indexed).
- Grading guide: all countries 409 impr pos 13.3 + www 104, 1 click; PAA: Is merit good for a Masters? Is 40% a pass at
  Masters? Is 70% a merit? What CGPA is distinction? Top 10 for "master's degree with merit" has no service sites.
- www URLs: "Alternate page with proper canonical tag" (25); Google-selected canonical is non-www. No action needed.
- SERPs 27 Oct (gl=uk): Birmingham 9 assignment sites + local pack; MFRD 9 UK sites with dedicated pages; Harvard: MyBib,
  Scribbr, Cite This For Me, BibGuru (hard); OSCOLA: small law sites in top 10 (doable).
- Semrush was logged out in Chrome on 27 Oct; did not log in.
- Fix plan sent to owner, waiting for yes per item: 1 grading guide Master's FAQs + table, 2 indexing requests (10/day),
  3 MFRD and HNC vs HND/HNC fix, 4 lighter template on subject/service pages, 5 internal links from the UK hub,
  6 education examples, 7 OSCOLA tool + guide, 8 new pages later, 9 owner off-site (reviews, guest posts, GBP only with a
  real address), 10 check after 2 weeks.
- 27 Oct 21:20 PKT: owner said yes; indexing-fix merged to main (b14fa53) and verified LIVE 21:45 PKT: marketing and HNC
  pages without the call and pay-half blocks (calculator and WhatsApp present); /assignment-help-uk shows "Subjects we
  support in the UK" and "Writing and research help"; /dissertation-help-uk shows "Help with each part of your dissertation".
- Indexing batch 1 (27 Oct 21:45 to 22:10 PKT, Chrome): REQUESTED 11: /assignment-help-leeds, /marketing-assignment-help,
  /finance-accounting-assignment-help, /healthcare-nursing-assignment-help, /business-management-assignment-help,
  /computing-it-assignment-help, /engineering-assignment-help, /proofreading-editing-services, /literature-review-help,
  /thesis-help, /research-proposal-help. Quota exceeded at /case-study-help.
  Already indexed now (report was stale): /education-assignment-help, /nvivo-thematic-analysis-help.
  Batch 2 (scheduled 28 Oct 13:00 PKT in this session): /case-study-help, /coursework-report-help, /data-analysis-help,
  /research-methodology-help, /excel-data-analysis-help and 7 guides (dissertation introduction, research question,
  human vs AI, nursing topics, CS topics, finance topics, Gibbs). Most show "URL is unknown to Google".
- 27 Oct late (owner yes each time, all verified live in Chrome):
  - 22:45 PKT grading guide: Master's grades table, 6 FAQs (70% distinction, merit %, merit vs 2:1, which is higher,
    40% pass, CGPA), sources (UCL Academic Manual s7, Leicester SR6 award, Birmingham Reg 7), title "UK University
    Grading System: First, 2:1, Merit, Distinction"; links to it from 6 guides.
  - 23:25 PKT education topics guide: 3 worked dissertation examples, where to read real ones (Leeds Library, OU ORO
    E822), 2 FAQs, title "40 Education Dissertation Topics and Examples (2026)".
  - 00:05 PKT (28 Oct) NEW /tools/oscola-referencing-generator, OSCOLA 5th edition (Oxford, 25 Mar 2026: no ibid,
    KBD from 9 Sep 2022, ECLI for EU cases, ECHR by app no, DOI or persistent links). 13 source types, footnote +
    later footnote (n 1) + tables/bibliography, autocite, Word export. Formatter src/utils/oscola.ts matches 32
    official examples. Live DOI lookup tested OK. Law page OSCOLA section now mentions the 5th edition.
  - Next (approved plan): OSCOLA referencing guide /blog/oscola-referencing-guide (own words; Oxford guide is
    CC BY-NC-SA, do not copy text). Indexing batch 2 scheduled 28 Oct 13:00 PKT (tool first).
  - Upwork: owner asked; explained Upwork bans work students submit for credit; proofreading, research, tutoring OK.

- 24 Dec (keyword batch from Website_Analysis Google Sheet; all built clean tsc+build, deployed to main):
  - EN batch (5 pages, target keywords from sheet + 1 first-hand "experience" note + freshness 2026-12-24):
    /education-assignment-help (education assignment help services, assignment helpers, advance study assignment),
    /cips-assignment-help (CIPS assignment help services, CIPS assignment writing),
    /data-analysis-help (data analysis assignment help, quantitative analysis assignment help, quantitative data
    analysis support; also fixed a stray em dash), /assignment-help-uk (assignment writer UK),
    /dissertation-help-uk (dissertation writing help UK, dissertation help in UK). Commit e883ea3.
  - AR batch (5 country pages): added colloquial/transliterated search terms students actually type
    (حل اسايمنت، اسايمنت بالانجليزي، مساعدة في الاسايمنت) to keywords + English-assignments section, kept in
    help/guidance framing; freshness 2026-12-24. Pages: Saudi, Qatar, Kuwait, Egypt, Oman. Commit a3db64c.
  - PENDING INDEXING (do when chat is linked to owner's computer / browser available): request indexing in GSC
    (sajjadakbarali5) for the 10 changed URLs above. Quota ~5-10/day, so spread across days. EN first (higher value).

- 25 Dec (INDEXING DONE): Requested indexing in GSC (domain property sc-domain:fizbusinessolutions.com,
  browser cebf5724 = sajjadakbarali5) for all 10 of the 24 Dec keyword-batch pages. All returned
  "Indexing requested / added to priority crawl queue", no quota exceeded. URLs:
  EN: /education-assignment-help, /cips-assignment-help, /data-analysis-help, /assignment-help-uk,
  /dissertation-help-uk. AR: /ar/assignment-help-saudi-arabia, /ar/assignment-help-qatar,
  /ar/assignment-help-kuwait, /ar/assignment-help-egypt, /ar/assignment-help-oman.
  All 10 were already "URL is on Google / indexed"; re-requested so Google re-crawls the updated content.
  No indexing backlog remaining. Next: check in a few days whether impressions/positions move.
