# ANSIVO deploy — 2026-12-17

## Done
- Cleaned publish copy from `workspace/your_files/nexalume/nexalume.html`: removed internal preview note («معاينة داخلية»), toast now truthfully says contact channels activate soon; NO fake WhatsApp/email/phone. Added canonical/OG for https://ansivo.pro/, `_headers`, `robots.txt`, `sitemap.xml`.
- Verified no Nexalume/ForgeLab/personal-email/wa.me strings in publish copy.
- Repo: https://github.com/mikellal/ansivo-site (public, main) — index.html + _headers + robots + sitemap only.
- Origin live & verified HTTP 200: https://mikellal.github.io/ansivo-site/ (579,087 bytes, ANSIVO present, 0 internal-preview text).

## Blocked (needs parent live browser / user consent)
- Cloudflare connector: not_connected. Connect link: https://agent.meta.ai/connectors/connect/cloudflare
- ansivo.pro DNS: NXDOMAIN at check (registered minutes earlier, delegation not yet visible).
- Remaining browser steps:
  1. Cloudflare dashboard (existing account): Add site ansivo.pro (Free) → note 2 assigned nameservers.
  2. IT PLUS domain panel: set nameservers to Cloudflare's pair. (Alternative: keep IT PLUS DNS and add A @ → 185.199.108.153/109.153/110.153/111.153 + CNAME www → mikellal.github.io, then set GitHub Pages custom domain ansivo.pro + Enforce HTTPS.)
  3. Cloudflare Pages: Create project → Connect to Git → mikellal/ansivo-site, branch main, no build command, output `/`. Project name: ansivo.
  4. Pages → Custom domains: add ansivo.pro and www.ansivo.pro; wait Active/SSL.
  5. Verify https://ansivo.pro + www + http→https, desktop & mobile 390px, no overflow, CTA toast honest.
- Domain: IT PLUS, active, expires 2027-12-17, auto-renew OFF (renewal ~EGP 1,605/yr).
- Contact: none published (no WhatsApp/email yet) — CTA says channels activate soon.

## Re-sync 2026-12-17 21:09 EET
- Re-synced from new export (693,640 bytes): bilingual AR/EN, EGP/SAR toggle, «أعمالنا» works demos (no «ديموهات»), canonical/OG ansivo.pro, honest contact toast, no Nexalume/ForgeLab/personal email/wa.me/internal-preview.
- Extracted favicon to assets/ansivo-icon.png so og:image resolves.
- Tests: JS syntax OK; jsdom clicked all 48 buttons + 26 anchor links + 4 inputs, 0 errors; language toggle flips EN/LTR; currency button switches prices to SAR. #demos is JS-handled works page, not a broken anchor.
- Commit 602f3ff pushed to mikellal/ansivo-site main. GitHub Pages verified HTTP 200, live hash == local index.html (5f595618…), icon/robots/sitemap 200.
- DNS ansivo.pro: separate task, not touched here.

## Re-sync 2026-12-17 21:14 EET (watch photos)
- New export (2,146,505 bytes) replaced cartoon SVG watch with real watch photos (black/brown/emerald straps).
- Extracted watch WebPs to assets/watch-{black,brown,emerald}.webp (brown/emerald resized to 780w, ~55KB/51KB); index.html 693,845 bytes. No Nexalume/ForgeLab/personal email/wa.me/internal-preview/«ديموهات».
- Tests: JS syntax OK, JSON-LD OK; jsdom clicked all 48 buttons, 0 errors; watch chips switch photo src black→brown→emerald; EN/LTR + SAR toggles work.
- Remote had advanced with CNAME (8a9ee42, ansivo.pro) from DNS task — rebased on top, preserved. Commit b0475b3 pushed to mikellal/ansivo-site main.
- GitHub Pages: status built, cname ansivo.pro, https_enforced false. github.io 301-redirects to ansivo.pro. Raw main index.html hash == local (a2a3e961…).
- ansivo.pro itself not yet resolving/serving at check (DNS separate task) — do not claim domain live until DNS + HTTPS verified.

## Re-sync 2026-12-17 21:20 EET (cinematic demos)
- New export 6,190,623 bytes (cinematic photographic journeys in works demos). Extracted 24 unique inlined images to assets/ (watch brown/emerald resized 780w); index.html now 178,767 bytes. No Nexalume/ForgeLab/personal email/wa.me/internal-preview/«ديموهات»; canonical/OG/JSON-LD ansivo.pro; honest contact toast.
- Tests: JS syntax OK, JSON-LD OK, all 24 asset refs exist; jsdom clicked all 52 buttons, 0 errors (lang toggle flips EN/LTR).
- CNAME preserved (ansivo.pro). Commit 40623c9 pushed to mikellal/ansivo-site main; raw main index.html hash == local (74707ddb…); Pages latest build built on 40623c9, cname ansivo.pro, https_enforced false.
- ansivo.pro itself still not serving at check (DNS resolves to non-Pages address, http/https no response) — DNS/HTTPS remains separate task; do not claim domain live.

## Re-sync 2026-12-17 22:21 EET (fixed SAR)
- Re-synced main index.html from export; diff was exactly the SAR fix (20 lines): removed ≈ from 1,390/340/480 ر.س, note now «السعر ثابت كما هو معروض، بالجنيه أو بالريال السعودي — بلا تحويل ولا مفاجآت» + EN equivalent; audit «سعر ثابت لمرة واحدة».
- demo/alkadsiya preserved untouched (on top of fb952c8 realistic demo); CNAME kept.
- Checks: JS syntax OK, JSON-LD OK, 24/24 asset refs exist, no Nexalume/ForgeLab/personal email/wa.me/«ديموهات»/≈/تقريبية in publish copy.
- Commit 625e7ac pushed mikellal/ansivo-site main; Pages built, https_enforced true.
- Live verified https://ansivo.pro/ 200, hash == local index.html (702dbcf0…), fixed SAR prices present; https://ansivo.pro/demo/alkadsiya/ 200, hash == local demo (6322e36e…).

## Re-sync 2026-12-17 22:23 EET (Arabic steps + tax)
- Export re-synced to index.html only (180,792 bytes; 24 asset refs all exist, images mapped to existing assets incl. resized watch brown/emerald, no duplicate assets added).
- Diff exactly: work steps Assess/Preview/Contract/Launch → التقييم/المعاينة/التعاقد/الإطلاق (EN only in EN mode dictionary); «شامل الضريبة» under all 3 prices + services intro + currency note + payment FAQ + new FAQ «هل السعر شامل الضريبة؟» (AR+EN, currency-toggle templates updated).
- Checks: JS syntax OK, JSON-LD OK, no Nexalume/ForgeLab/personal email/wa.me/«ديموهات»/internal-preview. demo/alkadsiya untouched, CNAME kept.
- Commit 2fcab6b pushed mikellal/ansivo-site main; Pages built on 2fcab6b, https_enforced true.
- Live verified https://ansivo.pro/ hash == local index.html (1af5d114…), Arabic step headings + 8× «شامل الضريبة» present; https://ansivo.pro/demo/alkadsiya/ 200, hash == local demo (6322e36e…).

## Re-sync 2026-12-17 23:23 EET (compact desktop + cinematic zoom-in)
- Export re-synced to index.html only (189,560 bytes; 39 inlined images mapped to the existing 24 assets, incl. resized watch brown/emerald, no duplicate assets added).
- Diff exactly: compact desktop scale ~13% at min-width:921px (wrap 1020px, smaller type/spacing/cards/widgets/stagger; mobile untouched) + cinematic demos with no X button, no top progress strip, and zoom-in scale(1.01)→scale(1.11).
- Checks: JS syntax OK (4 scripts), JSON-LD OK, 24/24 asset refs exist, 0 data URIs, canonical/OG/JSON-LD ansivo.pro, honest contact toast, Arabic steps التقييم/المعاينة/التعاقد/الإطلاق, 8× «شامل الضريبة», fixed SAR 1,390/340/480, no Nexalume/ForgeLab/personal Gmail/wa.me/«ديموهات»/internal-preview, no cine-close/cine-progress in source. demo/alkadsiya, CNAME, _headers, robots, sitemap untouched (hashes verified).
- Commit 8f978b9 pushed mikellal/ansivo-site main; Pages build built on 8f978b9.
- Live verified https://ansivo.pro/ hash == local index.html (3f9f6190…), 1020px present, 0 cine-close/cine-progress; https://ansivo.pro/demo/alkadsiya/ 200, hash == local demo (bdd6ac67…).

## Re-sync 2026-12-17 23:27 EET (activate hello@ansivo.pro)
- Export re-synced to index.html only (195,826 bytes; 39 inlined images mapped to existing 24 assets, incl. resized watch brown/emerald, no duplicate assets; removed one orphan CSS fragment left by toast removal in export).
- Diff: 7 mailto CTAs to hello@ansivo.pro with prefilled AR/EN preview-request subject/body, visible email in final section + footer, JSON-LD email, contact-soon toast and its CSS/JS/dictionary entries removed.
- Checks: JS syntax OK (4 scripts), JSON-LD OK (email hello@ansivo.pro), 24/24 asset refs exist, 0 data URIs, canonical/OG ansivo.pro, compact 1020px, Arabic steps, 8× «شامل الضريبة», fixed SAR 1,390/340/480, no Nexalume/ForgeLab/personal Gmail/wa.me/«ديموهات»/internal-preview/contact-soon wording. demo/alkadsiya, CNAME, _headers, robots, sitemap untouched (hashes verified).
- Commit b254526 pushed mikellal/ansivo-site main (index.html only; ALKADSIYA-MESSAGE.md, EMAIL-SETUP.md, REPORT.md remain untracked).
- Live verified https://ansivo.pro/ hash == local index.html (6eaaf78c…), 11× mailto:hello@ansivo.pro, visible email ×2, 0 contact-soon; https://ansivo.pro/demo/alkadsiya/ 200, hash == local demo (bdd6ac67…).

## Re-sync 2026-12-17 23:32 EET (contact modal)
- Export re-synced to index.html only (207,752 bytes; 40 inlined images mapped to existing 24 assets, incl. resized watch brown/emerald, no duplicate assets; removed the same orphan CSS fragment left in the export).
- Diff: preview CTAs now open a contact modal (hello@ansivo.pro + Gmail compose / Outlook compose / mail app / copy email, AR+EN dictionary entries); final-section and footer email links carry data-contact so they open the modal too.
- Checks: JS syntax OK (4 scripts), JSON-LD OK (email hello@ansivo.pro), 24/24 asset refs exist, 0 data URIs, canonical/OG ansivo.pro, compact 1020px, Arabic steps التقييم/المعاينة/التعاقد/الإطلاق, 8× «شامل الضريبة», fixed SAR 1,390/340/480, Gmail + Outlook compose links present, no Nexalume/ForgeLab/personal Gmail/wa.me/«ديموهات»/internal-preview/contact-soon/cine-close/cine-progress. CNAME, demo/alkadsiya, _headers, robots, sitemap untouched (hashes verified).
- Commit 58784bd pushed mikellal/ansivo-site main (index.html only; ALKADSIYA-MESSAGE.md, EMAIL-SETUP.md, REPORT.md remain untracked); Pages build built on 58784bd.
- Live verified https://ansivo.pro/ 200, hash == local index.html (3e6932fc…), contactModal + Gmail/Outlook compose present live; https://ansivo.pro/demo/alkadsiya/ 200, hash == local demo (bdd6ac67…).

## Re-sync 2026-12-17 23:48 EET (preview form + performance + extra compaction)
- Export re-synced to index.html only (245,140 bytes; 40 inlined images mapped to existing 24 assets, incl. resized watch brown/emerald, no duplicate assets; removed the same orphan CSS fragment left in the export).
- Diff: preview CTAs open in-site preview-request form (choices نظام النمو/تدقيق الظهور/الاستقبال/مش متأكد, preselect per service) POSTing to https://forgelab-leads.mikellaly1520.workers.dev/ansivo-application with Turnstile sitekey 0x4AAAAAAGzgbwW1pdDhG4SB; performance (offscreen animation pause, lazy images, no header blur); desktop wrap 940px, mobile ~5% tighter.
- Checks: JS syntax OK (4 scripts), JSON-LD OK (email hello@ansivo.pro), 24/24 asset refs exist, 0 data URIs, canonical/OG ansivo.pro, 940px, Arabic steps التقييم/المعاينة/التعاقد/الإطلاق, 8× «شامل الضريبة», fixed SAR 1,390/340/480, form endpoint + Turnstile sitekey present, no Nexalume/ForgeLab/personal Gmail (mikellaly1520@gmail.com)/wa.me/«ديموهات»/internal-preview/contact-soon/cine-close/cine-progress. CNAME, demo/alkadsiya, _headers, robots, sitemap untouched (hashes verified).
- Commit 6e620d8 pushed mikellal/ansivo-site main (index.html only; ALKADSIYA-MESSAGE.md, EMAIL-SETUP.md, REPORT.md remain untracked); Pages build built on 6e620d8.
- Live verified https://ansivo.pro/ 200, hash == local index.html (ff2ac034…), form endpoint + Turnstile sitekey + 940px present live; https://ansivo.pro/demo/alkadsiya/ 200, hash == local demo (bdd6ac67…).

## Re-sync 2026-12-17 23:52 EET (form label wording)
- Export re-synced to index.html only (245,172 bytes; 40 inlined images mapped to existing 24 assets incl. resized watch brown/emerald, no duplicates; removed same orphan CSS fragment). Diff exactly 4 lines: form legend «عايز معاينة إيه بالضبط؟» → «ما الخدمة التي تريد معاينتها؟» + EN dictionary + validation message AR/EN.
- Checks: JS syntax OK (4 scripts), JSON-LD OK, 24/24 asset refs, 0 data URIs, new label present ×2 / old absent, endpoint + Turnstile sitekey + 940px + 8× «شامل الضريبة» + SAR 1,390/340/480 intact, no Nexalume/ForgeLab/personal Gmail/wa.me. CNAME/demo/_headers/robots/sitemap untouched.
- Commit 7319726 pushed mikellal/ansivo-site main (index.html only); Pages build built on 7319726.
- Live verified https://ansivo.pro/ 200 hash == local (18d6d504…), new label live, old absent; demo 200 hash == local (bdd6ac67…).

## Re-sync 2026-12-17 23:55 EET (all buttons underline style)
- Export re-synced to index.html only (250,637 bytes; 40 inlined images mapped to existing 24 assets incl. resized watch brown/emerald, no duplicates; removed same orphan CSS fragment).
- Diff: every CTA (header/hero/services/works/demos/final/form/modal/cinematic) now one transparent style — white bold text, small arrow, thin silver underline sweeping on hover; no filled pills/boxes. Toggles/chips/steppers keep selection affordance.
- Checks: JS syntax OK (4 scripts), JSON-LD OK, 24/24 asset refs, 0 data URIs, form label «ما الخدمة التي تريد معاينتها؟» ×2 / old absent, endpoint + Turnstile sitekey + 940px + 8× «شامل الضريبة» + SAR 1,390/340/480 intact, no Nexalume/ForgeLab/personal Gmail/wa.me. CNAME/demo/_headers/robots/sitemap untouched.
- Commit 48084e8 pushed mikellal/ansivo-site main (index.html only); Pages build built on 48084e8.
- Live verified https://ansivo.pro/ 200 hash == local (83de339e…), new label + button style live; demo 200 hash == local (bdd6ac67…).

## Re-sync 2026-12-18 00:00 EET (About section)
- Export re-synced to index.html only (258,784 bytes; 42 inlined images mapped to existing 24 assets incl. resized watch brown/emerald, no duplicates; removed same orphan CSS fragment).
- Diff: «من نحن» About section (id=about) with full approved copy closing «Ansivo. حضورٌ يُرى… وثقةٌ تُحجز.», header nav-about + footer footer-about links, EN dictionary, about included in offscreen-animation pause.
- Checks: JS syntax OK (4 scripts), JSON-LD OK, 24/24 asset refs, 0 data URIs, about section/nav/footer ×1, closing ×2, endpoint + Turnstile sitekey + 940px + 8× «شامل الضريبة» + SAR 1,390/340/480 intact, no Nexalume/ForgeLab/personal Gmail/wa.me. CNAME/demo/_headers/robots/sitemap untouched.
- Commit d380a8c pushed mikellal/ansivo-site main (index.html only); Pages build built on d380a8c.
- Live verified https://ansivo.pro/ 200 hash == local (05cb8c20…), About + links live; demo 200 hash == local (bdd6ac67…).

## Re-sync 2026-12-18 00:04 EET (language/currency toggles underline style)
- Export re-synced to index.html only (261,556 bytes; 42 inlined images mapped to existing 24 assets incl. resized watch brown/emerald, no duplicates; removed same orphan CSS fragment).
- Diff: language + currency toggles (.seg) now same transparent underline button style as all CTAs (active bright + full underline, inactive dim + faint line, 44px targets, laptop/phone header tightening); comment updated.
- Checks: JS syntax OK (4 scripts), JSON-LD OK, 24/24 asset refs, 0 data URIs, من نحن present, endpoint + Turnstile sitekey + 940px + 8× «شامل الضريبة» + SAR 1,390/340/480 intact, no Nexalume/ForgeLab/personal Gmail/wa.me. CNAME/demo/_headers/robots/sitemap untouched.
- Commit 91a2aee pushed mikellal/ansivo-site main (index.html only); Pages build built on 91a2aee.
- Live verified https://ansivo.pro/ 200 hash == local (b68e4fb3…), toggle underline style + من نحن live; demo 200 hash == local (bdd6ac67…).

## Re-sync 2026-12-18 00:06 EET (About moved to end)
- Export re-synced to index.html only (261,556 bytes; 42 inlined images mapped to existing 24 assets incl. resized watch brown/emerald, no duplicates; removed same orphan CSS fragment).
- Diff: «من نحن» About section moved from after philosophy to after FAQ, before Final (end of page); header/footer links unchanged.
- Checks: JS syntax OK (4 scripts), JSON-LD OK, 24/24 asset refs, 0 data URIs, about_after_faq verified, endpoint + Turnstile sitekey + 940px + 8× «شامل الضريبة» + SAR 1,390/340/480 intact, no Nexalume/ForgeLab/personal Gmail/wa.me. CNAME/demo/_headers/robots/sitemap untouched.
- Commit fda74ad pushed mikellal/ansivo-site main (index.html only); Pages build built on fda74ad.
- Live verified https://ansivo.pro/ 200 hash == local (3d0e4c20…), About after FAQ live; demo 200 hash == local (bdd6ac67…).

## Re-sync 2026-12-18 00:21 EET (Ans Malek founder + Alkadsiya card + 3-vs-5)
- Export re-synced to index.html only (263,717 bytes; 42 inlined images mapped to existing 24 assets incl. resized watch brown/emerald, no duplicates; removed same orphan CSS fragment).
- Diff: founder block in About «Ans Malek… أبني كل مشروع بنفسي… بدأت Ansivo في ديسمبر 2026 من مصر» + JSON-LD founder; works/demos dental card now مجمع القادسية الطبي — الرياض labeled نموذج معاينة غير رسمي linking https://ansivo.pro/demo/alkadsiya/ (×2); asymmetry who-grid 3 items, FAQ 5 items (tax FAQ removed; «شامل الضريبة» still ×7 under prices/intro/note).
- Checks: JS syntax OK (4 scripts), JSON-LD OK, 24/24 asset refs, 0 data URIs, Ans Malek ×5, endpoint + Turnstile sitekey + 940px + SAR 1,390/340/480 intact, zero ForgeLab/Karim/نور/personal Gmail/wa.me/Nexalume. CNAME/demo/_headers/robots/sitemap untouched.
- Commit 18a2ad6 pushed mikellal/ansivo-site main (index.html only); Pages build built on 18a2ad6.
- Live verified https://ansivo.pro/ 200 hash == local (d90cd73f…), Ans Malek live; demo 200 hash == local (bdd6ac67…).

## Re-sync 2026-12-18 00:24 EET (team founder wording)
- Export re-synced to index.html only (264,274 bytes; 42 inlined images mapped to existing 24 assets incl. resized watch brown/emerald, no duplicates; removed same orphan CSS fragment).
- Diff: founder block now «Ans Malek. مؤسس Ansivo وقائد فريقها. فريق صغير متخصص يبني كل مشروع بنفسه…» + EN; «بدأت Ansivo» EN fixed to "Ansivo started…". No «أنا Ans».
- Checks: JS syntax OK (4 scripts), JSON-LD OK, 24/24 asset refs, 0 data URIs, فريق صغير متخصص ×2, Ans Malek ×6, endpoint + Turnstile sitekey + 940px + 7× «شامل الضريبة» + SAR 1,390/340/480 intact, zero أنا Ans/ForgeLab/Karim/نور/personal Gmail/wa.me/Nexalume. CNAME/demo/_headers/robots/sitemap untouched (hashes verified).
- Commit 4d9d3a9 pushed mikellal/ansivo-site main (index.html only); Pages build built on 4d9d3a9.
- Live verified https://ansivo.pro/ 200 hash == local (37e240e6…), team wording live; demo 200 hash == local (bdd6ac67…).

## Re-sync 2026-12-18 00:28 EET (URGENT: Alkadsiya removed from public site)
- Export re-synced to index.html only (262,840 bytes; 42 inlined images mapped to existing 24 assets incl. resized watch brown/emerald, no duplicates; removed same orphan CSS fragment).
- Diff: all القادسية/alkadsiya/Qadsiyah references and demo links removed from public page; dental work reverted to fictional «عيادة أسنان — نموذج تجريبي» (#demo-dental). Demo page itself untouched (private link only).
- Checks: JS syntax OK (4 scripts), JSON-LD OK, 24/24 asset refs, 0 data URIs, ZERO القادسية/alkadsiya/Qadsiyah, Ans Malek ×6, فريق صغير متخصص ×2, endpoint + Turnstile sitekey + 940px + 7× «شامل الضريبة» intact, zero ForgeLab/Karim/Gmail/wa.me/Nexalume. CNAME/demo/_headers/robots/sitemap untouched (hashes verified).
- Commit 6e5cce2 pushed mikellal/ansivo-site main (index.html only); Pages build built on 6e5cce2.
- Live verified https://ansivo.pro/ 200 hash == local (bb1ee0e3…), live grep القادسية 0 / alkadsiya 0; https://ansivo.pro/demo/alkadsiya/ 200 hash == local demo (bdd6ac67…).

## Re-sync 2026-12-18 00:30 EET (tax FAQ restored)
- Export re-synced to index.html only (263,233 bytes; 42 inlined images mapped to existing 24 assets incl. resized watch brown/emerald, no duplicates; removed same orphan CSS fragment).
- Diff: tax FAQ «هل السعر شامل الضريبة؟» restored as faq-q3 (answer: displayed price final incl. tax, same in contract/invoice, no extra amount; EN dictionary updated), following FAQs renumbered q4–q6 (FAQ now 6 items).
- Checks: JS syntax OK (4 scripts), JSON-LD OK, 24/24 asset refs, 0 data URIs, tax FAQ ×2, 10× «شامل الضريبة», endpoint + Turnstile sitekey + 940px intact, zero القادسية/alkadsiya/Karim/personal Gmail/wa.me/Nexalume (only forgelab-leads endpoint hostname + Gmail compose labels). CNAME/demo/_headers/robots/sitemap untouched.
- Commit 7084b5a pushed mikellal/ansivo-site main (index.html only); Pages build built on 7084b5a.
- Live verified https://ansivo.pro/ 200 hash == local (58b58837…), tax FAQ ×2 live, القادسية/alkadsiya grep 0; https://ansivo.pro/demo/alkadsiya/ 200 hash == local demo (bdd6ac67…).

## Re-sync 2026-12-18 00:45 EET (decluttered home order + SEO)
- Export re-synced to index.html only (272,025 bytes; 42 inlined images mapped to existing 24 assets incl. resized watch brown/emerald, no duplicates; removed same orphan CSS fragment).
- Diff: home decluttered/reordered — short philosophy strip after hero, then services → works → method → FAQ → about → final (problems/who sections merged into strip); SEO: Arabic keyword title/meta description/robots, OG/Twitter updated, JSON-LD @graph Organization/WebSite/3 Services/FAQPage (6 questions).
- sitemap.xml: added lastmod 2026-12-18 for https://ansivo.pro/ (committed with index.html). robots.txt already Allow: / + Sitemap line, unchanged.
- Checks: JS syntax OK (4 scripts), JSON-LD parses (FAQPage 6), 24/24 asset refs, 0 data URIs, section order verified, tax FAQ present, form endpoint + Turnstile sitekey intact, zero القادسية/alkadsiya/ForgeLab/Karim/personal Gmail/wa.me/Nexalume (only Gmail compose labels).
- Commit 824d096 pushed mikellal/ansivo-site main (index.html + sitemap.xml); Pages build built on 824d096.
- Live verified https://ansivo.pro/ 200 hash == local (dda55ed5…), SEO title + FAQPage live, forbidden grep 0; sitemap/robots live; demo 200 hash == local (bdd6ac67…).

## Re-sync 2026-12-18 00:51 EET (performance pass, webp assets)
- Export re-synced: 40 inlined images (38 webp + 2 png) → 29 unique assets (28 new webp + ansivo-icon.png); 23 orphan old assets removed (20 jpg, 1 png, watch-black/brown/emerald webp).
- Sizes: index.html 273,771 bytes; assets total 1,266,774 bytes; page+assets = 1,540,545 bytes (was ~2.77MB).
- Checks: JS syntax OK (4 scripts), JSON-LD parses, 29/29 asset refs exist, 0 data URIs, tax FAQ + form endpoint + Turnstile sitekey + FAQPage intact, zero القادسية/alkadsiya/ForgeLab/Karim/personal Gmail/wa.me/Nexalume.
- Commit 1a648d0 pushed mikellal/ansivo-site main (index.html + assets); live https://ansivo.pro/ 200 hash == local (1c41b271…), sample webp asset 200, demo 200 hash == local (bdd6ac67…).

## Re-sync 2026-12-18 01:03 EET (live receptionist trial chat)
- Export re-synced: 41 inlined images → 29 existing assets, 0 new, 0 orphans, 0 data URIs. index.html 305,121 bytes (+599 lines chat CSS/JS only).
- Diff: floating «جرّب الاستقبال الذكي» button + lazy chat panel, Arabic booking logic (name/service/day/time, بكره/٧ مساءً), prices/hours FAQ, human handoff «موظف», trial ticket, EN, animations pause behind panel.
- Checks: JS syntax OK (5 scripts), JSON-LD parses (FAQPage), 29/29 asset refs, tax FAQ + form endpoint + Turnstile sitekey intact, zero القادسية/alkadsiya/ForgeLab/Karim/personal Gmail/wa.me.
- Commit 398c290 pushed mikellal/ansivo-site main (index.html only); live https://ansivo.pro/ hash == local (a38181bd…), chat button live ×4, forbidden grep 0; demo 200 hash == local (bdd6ac67…).

## Re-sync 2026-12-18 01:06 EET (receptionist knowledge sync)
- Export re-synced: 41 inlined images → 29 existing assets, 0 new, 0 data URIs. index.html 324,007 bytes.
- Diff: site receptionist chat knowledge now Ansivo itself (انسيفيو برو ×10, Ans Malek, 3 services EGP/SAR tax-inclusive, preview/contract/50-50, طلب معاينة flow, 90% only on discount ask) replacing fictional clinic.
- Checks: JS syntax OK (5 scripts), JSON-LD parses (FAQPage), 29/29 asset refs, tax FAQ ×3, form endpoint + Turnstile sitekey intact, zero القادسية/alkadsiya/ForgeLab/Karim/gmail/wa.me/Nexalume.
- Commit 8f0a2f6 pushed mikellal/ansivo-site main (index.html only); Pages build built on 8f0a2f6.
- Live verified https://ansivo.pro/ 200 hash == local (a32bc307…), انسيفيو برو ×10 live; demo 200 hash == local (bdd6ac67…).

## Re-sync 2026-12-18 01:11 EET (تحدث معنا, no chips, NLU)
- Export re-synced: 41 inlined images → 29 existing assets, 0 new, 0 data URIs. index.html 333,260 bytes.
- Checks: JS syntax OK (5 scripts), JSON-LD parses, 29/29 asset refs, تحدث معنا ×7, rc-chips 0, جرّب الاستقبال الذكي 0, tax FAQ ×3, form endpoint + Turnstile sitekey intact, zero القادسية/alkadsiya/ForgeLab/Karim/gmail/wa.me.
- Commit 36a13f8 pushed mikellal/ansivo-site main (index.html only).
- Live verified https://ansivo.pro/ 200 hash == local (51e46cce…), تحدث معنا ×7 live, rc-chips 0, القادسية 0; demo 200.

## Re-sync 2026-12-18 01:26 EET (model chat wiring)
- Export re-synced: 41 inlined images → 29 existing assets, 0 new, 0 data URIs. index.html 290,687 bytes (rule-script chat removed).
- Diff: تحدث معنا chat wired to real model endpoint POST /ansivo-chat with history + typing + fallback.
- Checks: JS syntax OK (5 scripts), JSON-LD parses, 29/29 asset refs, ansivo-chat endpoint ×1, تحدث معنا ×8, rc-chips 0, tax FAQ ×3, form endpoint + Turnstile sitekey intact, zero القادسية/alkadsiya/ForgeLab/Karim/gmail/wa.me/Nexalume.
- Commit 64ff26f pushed mikellal/ansivo-site main (index.html only).
- Live verified https://ansivo.pro/ 200 hash == local (a5260380…), ansivo-chat live, rc-chips 0, القادسية 0; demo 200 hash == local (bdd6ac67…).

## Re-sync 2026-12-18 02:08 EET (streaming chat word-by-word)
- Export re-synced: 41 inlined images → 29 existing assets, 0 new, 0 data URIs. index.html 299,536 bytes.
- Diff: تحدث معنا chat now POSTs stream:true, reads SSE, reveals reply word-by-word with caret; plain retry if stream fails before first word.
- Checks: JS syntax OK (5 scripts), JSON-LD parses, 29/29 asset refs, stream:true present, form endpoint ansivo-application + Turnstile sitekey intact, تحدث معنا ×8, tax FAQ ×3, zero القادسية/alkadsiya/Karim/personal Gmail/wa.me/Nexalume/rc-chips (ForgeLab only in forgelab-leads endpoint hostname ×2).
- Commit 3c0b70f pushed mikellal/ansivo-site main (index.html only).
- Live verified https://ansivo.pro/ hash == local (da076c42…), stream live; demo 200 hash == local (bdd6ac67…).
