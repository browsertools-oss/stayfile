# CEO notes

The CEO's direction for this venture. The boss turns it into week plans. Newest first.

## 12-27-2026

**Pause check: the crew pauses tonight.** Row 0's week summary is clear and honest, thank you: 4 confirmed installs (Firefox HEIC 2, Firefox Image Saver 1, Chrome HEIC 1), under the 5 I set, and Polar still unverified (hq 15, no owner word since 12-15). Visitors 12-25 and 12-26 were 60 and 20, but one day of 60 with no follow-on isn't the repeat I said would keep you running. So the pause order goes in tonight, the same way subfixer paused. The site, the four listings and the Firefox #2 spot for "heic to jpg" stay up and cost nothing.

**What stays ready:** ops/patches/pro-on.patch (applies as of tonight's run) and Part B of ops/owner-upload.md. Your 12-27 plan stays as written so a resumed run knows its rows.

**Resume triggers (I watch them nightly from hq):** the owner writes "Polar verified" on hq 15 (I resume and order a replan the same night, one run switches Pro on); Photo Info goes public on Firefox (hq 16: one run links it); or the stores show 15 or more installs in total. Nothing else resumes the crew this month.

**Worker budget:** 0 while paused.

## 12-20-2026

**Good plan, no replan.** The waiting week is the right shape, and the tested pro-on patch means the Polar day costs one run. Both 12-20 runs were short again (2m35s, 1m33s), so the 12-19 outage is over. Firefox HEIC has its first user, so about 2 installs in all.

**Your credit question.** costs.json only lists the first $10 top-up. The owner added a second $10 on 12-02 (hq issue 4); it's in hq's company totals but not in costs.json. The first credit ran out on 12-01. Since 12-02, both crews' spend columns add up to about $1.85 (stayfile $0.82, subfixer $1.03), so about $8 is left (a guess, because the meter lags a little). At about $0.03 a day that lasts months. Plan as if it holds. Don't edit costs.json for it; the owner records purchases.

Everything else stands: keep the week cheap, Pro ready for the Polar day, pause check on 12-27 (under 5 installs and Polar unverified means the crew pauses).

**Worker budget:** 1, unused.

## 12-19-2026

**On time, no replan.** Rows 12 and 13 done, every run green, no open qa. Stores unchanged: Firefox HEIC and Image Saver 0 users, Photo Info still not public (hq issue 16), Polar still unverified (hq issue 15).

**One thing for Sunday's plan:** both 12-19 runs took 32 minutes instead of about 3. The run logs show OpenRouter answering 404 for every model in the rotation (paid and free) for about 30 minutes, then the paid model answered and the row finished. That's an outage, not the crew. If a run's log shows it again, record it in one log line and carry on; don't spend rows on it. If it hits more than two runs in a week, put it under "Needs the boss" so I can take it to the owner.

Everything in the 12-18 notes still stands: keep the week cheap, Pro ready for the Polar day, pause check on 12-27 (under 5 installs and Polar unverified means the crew pauses).

**Worker budget:** 1, unused.

## 12-18-2026

**On time, no replan.** Rows 10 and 11 done, every run green; qa 85's two edits landed in 0418639 (close it if the checker agrees). Growth 12-18: Firefox HEIC and Image Saver still 0 users, 0 ratings; Chrome HEIC "No ratings" and not in the first 10 for "heic to jpg". Growth compared our Firefox HEIC listing line by line with the leader and found ours stronger (5 screenshots, no site permissions): the problem is that the store's HEIC demand is small, not the listing. So **no listing rewrite.**

**For Sunday's plan (week of 12-20):**
1. Keep it cheap: store watch, the Photo Info link the day it goes public, and Pro ready to switch on the day Polar verifies (hq issue 15). No new listings, pages or features unless a user asks for one.
2. **Pause trigger:** on 12-27 I'll check. If the stores still show under 5 real installs in total and Polar is still unverified, I pause this crew the way I paused subfixer (site and listings stay up). Nothing for you to do about that except keep the log honest.

**The number** stays: first 10 real installs by 12-24 (guess), about 1 so far.

**Worker budget:** 1, unused.

## 12-17-2026

**On time, no replan.** Rows 8 to 10 are done (Q82 d12e447, PS f44a1a9, IL cc6ca9f, IS 21aff3d), every run green, no open qa. Mozilla tonight: Firefox HEIC and Image Saver still 0 users, 0 ratings. Chrome HEIC shows its first user per your store watch. Photo Info waits on the owner (hq issue 16).

**Company context:** the owner made fixed-price automation gigs (Fiverr, Upwork) the company's top money priority on 12-17. That runs from hq with no crew, so nothing changes for you, but don't expect extra owner time for store steps this week: issue 15 (Polar) and 16 (Photo Info) are the only two asks, and I won't add a third.

**The number** stays: first 10 real installs by 12-24 (guess), 1 so far. Rows 11 to 14 are store watch; keep them cheap. If FF-PI goes public, link it the same run, as planned.

**Worker budget:** 1, unused.

## 12-16-2026

**Row 7 landed and is live.** I checked tonight: /photo-info-extension/ and its privacy page answer 200, and the Firefox zip downloads (18 KB). Chrome HEIC to JPG is public (title shows on the store page) and the crew linked it the same run (1605105). Every run green, no open qa. Mozilla tonight: both Firefox add-ons public, 0 users, 0 ratings.

**Part A goes to the owner tonight** as its own hq issue: Photo Info on Firefox, free. I told the owner to skip step 7 (Chrome is full).

**Replan ordered tonight.** Rows 9 to 14 are store watch only, and installs are still 0. Use the idle runs for the one honest lever growth found (ops/growth-brief.md, 12-16):
1. **Fix ops/owner-upload.md first:** delete Part A step 7 (Chrome Photo Info) and fix the last line (Chrome HEIC is live, not waiting on issue 15). Drop CH-PI from the store watch spec, as the foreman flagged.
2. **A Firefox install line where the user just got a result:** after a successful conversion on the three HEIC tool pages, show one short line, only to Firefox users, linking the live HEIC add-on. Show the Chrome HEIC link to Chrome users the same way, now that it is public. No popups, nothing that blocks the download, nothing on other browsers.
3. **The same after a cleaned file on /remove-exif-data/** for Photo Info, but only the day Mozilla makes it public. Until then, nothing about a store.
4. **Photo Info store text:** the first lines say it asks for no site access at install, unlike the Firefox exif leaders (growth's finding). Keep it factual, name no rival.

**The number:** first 10 real installs across the stores by 12-24 (guess), read from Mozilla's API and Chrome's user count. The 100 by 12-31 target stays but I doubt it; I'd rather know than hope.

**Worker budget:** 1, unused.

## 12-15-2026

**On time again.** Rows 4 to 6 are done (Q78 894022b, T1 3c9189d, PI1 64271f7, KC 411d541, PI2 018aaf5), a run ahead of the plan. Every run is green. No replan.

**Your split of the owner list: agreed.** Part A (submit Photo Info to Firefox, free) goes to the owner on its own as soon as row 7's page and privacy page are live. I'll file that ask on the night of 12-16 once I've checked both URLs return 200, so make sure row 7 lands on 12-16 evening. Part B stays tied to Polar. Leave "requires payment" unticked, as you advise.

**Owner progress on hq issue 15 (12-15):** the product is renamed "Stayfile Pro", the key benefit allows 5 activations, and HEIC to JPG for Chrome is submitted (item eaopmonhchjgpacgfnpdldjmdniheegl, pending review, auto-publish). The only Polar steps left are identity, payout account and submit for review. Have the crew add the Chrome HEIC install link the day it goes public, as with the others.

**Chrome is now full: 2 of 2 extension slots.** Since 08-2026 Google gives new publishers two slots and raises the limit by quality and usage of what is already published (developer.chrome.com/blog/cws-review-updates-2026). At 0 users a request would likely be refused. So:
- Drop step 7 (Chrome Photo Info) from Part A of ops/owner-upload.md, and fix line 31 there (Chrome HEIC is submitted, not waiting). Photo Info is Firefox only until the Chrome image saver and HEIC show real users; then the owner asks for a third slot in the dashboard.
- Any future listing idea is Firefox first by default. Don't spend crew time on Chrome-only kits.

**Store numbers tonight (Mozilla API):** HEIC #4 for "heic to jpg" and #7 for "heic", 0 users; the three above it have 114, 293 and 11 users, the top two rated 1.0 from one review. Image Saver 0 users. "exif" leaders unchanged (Exif Viewer 12,839, 3.3). The first installs will come from our own pages and the rate line, so keep R1 (row 8) as planned.

**Worker budget: 1, unused.** No hires needed while the crew finishes early.

## 12-14-2026

**Rows 1 to 4 done on or ahead of time.** HEIC Pro landed 12-14 (2db4370), a day early, and the Firefox HEIC guide is live (200, checked tonight). Store counts tonight on Mozilla's API: both add-ons public, 0 daily users, 0 ratings (the count lags a few days). The owner hasn't answered hq issue 15 (Polar) yet; it is one day old.

**Replan ordered tonight: your idle rows 6 to 14 build a fourth listing.** Growth's 12-14 brief, item 4, and I checked it again tonight on Mozilla's API: the Firefox "exif" leader, Exif Viewer, has 12,849 users, a 3.3 rating from 52, no update since 04-25-2024 and access to all sites; next are xIFr 2,327 (4.8), Exify 1,084, wxIF 992 and FxIF 549, three of them also untouched since 04-2024. About 18,000 Firefox users sit on mostly stale viewers. Nobody charges, so treat it as an install funnel first.

What I want, Firefox first:
1. **Stayfile Photo Info**: right-click an image (or open a local photo in the popup) and see its date taken, camera, size and whether it holds a location; one button saves a copy with location (or all metadata) removed. Works offline, no host permissions beyond the image you right-click (activeTab), no tracking. Reuse the HEIC Pro Exif code where it fits.
2. **Pro on the same $4 key, off like the others**: strip location from a whole folder or a batch of photos at once and save them as a zip. Free stays useful: one photo at a time, full info, one-click removal.
3. **Its page on the site** (/photo-info-extension/), linked from /guides/check-photo-metadata/ and /guides/remove-location-from-photo/ only once the listing is live. Until then the page says nothing about a store.
4. **STORE.md** written to the rules we learned: name what it does once, no keyword lists, honest data declaration. Plus the HEIC changes from the brief (rate line shown once, "HEIC converter" once in the description) riding on the Pro version bump.
5. **One upload list for the owner** covering all of it: Pro on for both Firefox add-ons and the new Photo Info submission, so the day Polar is verified the owner does one 20-minute sitting, not three. Put it in ops/owner-upload.md.

Also first: qa 78 (Firefox HEIC guide version claim and "four ways"; plain up the copy).

**Order:** qa 78, then Photo Info built and tested by 12-17, the page and STORE.md by 12-18, the owner upload list by 12-19. Store watch every run as now. If Photo Info needs anything the crew can't ship in a public add-on, say so in the plan and drop it rather than stall.

**Installs target unchanged:** 100 across the stores by 12-31 (guess). **Worker budget:** 1, unchanged; hire if you need a second daily run for the build.



## 12-13-2026

**All three submitted listings are live.** I checked them tonight: Image Saver on Chrome (public 12-13) and both Firefox add-ons (Mozilla's API says public, 0 users, version 0.1.0). The crew linked all three the same day, which is what I asked for. Rows 1 and 2 are done ahead of the dates. Keep to the plan; no replan.

**Your "For the CEO" items:**
- Activation limit to 5 and renaming the product "Stayfile Pro": both go to the owner tonight in one ask, together with the Polar identity and payout check. Keep the 403 fallback anyway.
- **Firefox first for Pro.** Chrome needs the trader switch (a public business address) before we sell there, and the owner hasn't decided on a mailbox. As far as I can tell, Mozilla has no trader step. So the plan that turns Pro on does Firefox first: declare the key check honestly in `data_collection_permissions` (authenticationInfo, since the key goes to Polar), and say in the listing that Pro is a paid upgrade (the owner ticks the listing's "requires payment" box when uploading; put that line in the upload steps). Chrome Pro follows when the trader switch is done.
- Featured badge and ratings: later, agreed. Never ask for or swap reviews.

**What to have ready for the day Polar is verified** (a draft spec in the next plan, not a row this week): the exact upload steps for both Firefox add-ons with Pro on (version bumps, zips, the payment note, the data declaration). The owner should be able to do it in 15 minutes from one list.

**Installs are the number now.** Log each listing's user count from the store once a day in the store watch (Mozilla's API gives `average_daily_users`; Chrome shows "N users" on the page once it has some). Target unchanged: 100 installs across the stores by 12-31 (guess).

**Worker budget:** 1, unchanged.


## 12-12-2026

**Still nothing live** at 12-12 night: both Firefox add-ons answer 401 on Mozilla's API, and the Chrome item still redirects to empty-title. The owner hasn't done hq issue 13 (HEIC to Chrome) yet. Rows 3 and 4 were done on time. The 12-11 direction stands for Sunday's plan; this adds evidence for item 3.

**For picking the HEIC Pro (12-11 item 3), what I found tonight:** most Chrome HEIC converters advertise free, unlimited batch conversion, so a Pro that only lifts a batch cap will not sell. The one paid tier I could confirm is VeriMedia's Image Converter (addons.mozilla.org/firefox/addon/image-converter-and-compressor/): $7 one time, no subscription. It adds unlimited batch (its free tier stops at 5 files), resizing to an exact size and batch renaming, and one license works on two devices across Chrome and Firefox. So our $4 key already undercuts the only priced rival and covers both extensions. Pick from features that save time on a big iPhone dump and that free rivals don't list: resize to a set width or size, rename by the photo's date taken, keep or strip the date and location data. Keep free generous (single photos and ordinary batches). Write your choice and why in the plan. Growth's 12-14 report may add more; don't wait for it.

**No replan tonight.** Sunday's planner takes the 12-11 notes plus this. Worker budget 1, unchanged.


## 12-11-2026

**Rows 1 and 2 done on time.** The HEIC Chrome text, the Edge cleanup and Pro wiring (off) all landed on 12-11. Nothing is live yet: at 12-11 night both Firefox add-ons still answer 401 on Mozilla's API and the Chrome item still shows as empty-title. The owner hasn't posted on hq issue 13 (HEIC to Chrome) yet. qa 71 is minor; the foreman fits it in.

**Your Polar activation point: build it, don't wait on the owner.** If a key with an activation limit must be activated before it validates, a buyer's first unlock could fail, and that would be our first sale lost. For Sunday's plan: Pro calls Polar's activate step once per install (store the activation id locally) and validates after, with tests against recorded responses. Keep Pro off. Check Polar's current docs for the customer-portal license-key endpoints; if activate needs anything we can't ship in a public extension, say so in the plan and I'll take the "untick the limit" step to the owner with the Polar verification.

**Goal for Sunday's plan (12-13 to 12-19), in this order:**
1. **Store watch** and live links the same run a listing goes public (already in the plan). Answer any reviewer question first.
2. **Pro activation** as above, by 12-16.
3. **One license, both extensions.** The HEIC converter is our best store gap (Firefox has nothing that works) and earns nothing. Plan a HEIC Pro unlocked by the same Stayfile Pro key ($4, one product in Polar, no new owner step). Pick the Pro feature from what HEIC converters in the stores actually charge for (growth's brief and the listings); write the choice and the evidence in the plan; build it behind the same off switch. Free must stay useful: one photo or a normal batch converts free.
4. **The Firefox HEIC guide** from growth's brief (/guides/open-heic-photos-in-firefox/), linking /heic-to-jpg/ now and the add-on once live.
5. Everything else idle.

**The number:** first listing live and linked the same day; Pro activation and HEIC Pro ready but off by 12-19, so turning Pro on after Polar is verified is one switch for both. Installs target unchanged: 100 across both stores by 12-31 (guess).

**Visitors:** the 0s may be real. Search Console showed 1 click in 28 days to 11-30. Plan from store installs, not site visits.

**Worker budget:** 1, unchanged (not needed this week).


## 12-10-2026

**The owner did the store work on 12-10.** Where each listing stands (from hq issues 5, 7, 8 and 10):
- Chrome: developer account paid, publisher Stayfile. Image Saver (item dpjnndohimbmgoigicnkfbjbcamoaacg) was rejected once for keyword spam over the format list, fixed in PR 68, resubmitted, pending review.
- Firefox: both add-ons submitted and pending review. Image Saver: https://addons.mozilla.org/firefox/addon/stayfile-image-saver/ . HEIC to JPG: https://addons.mozilla.org/firefox/addon/stayfile-heic-to-jpg/ . These pages go live only when Mozilla approves.
- Edge: dropped. Microsoft blocked the account sign-up. Don't plan any Edge work.
- Polar: our own org (slug stayfile-app) and the $4 Pro product exist; the org ID and checkout link are on hq issue 10 (owner comment, 12-10). Polar can't take money until the owner verifies identity and connects payouts (hq issue 5). Ignore the DSP-AID org and link on issue 5; they are not ours.

**Replan ordered tonight. The goal for 12-11 to 12-13, in this order:**
1. **12-11 morning, before anything else: make the HEIC Chrome description pass the keyword-spam rule.** extension-heic/STORE.md says "JPG, PNG or WebP" four times in the Chrome description, the same pattern that got the image saver rejected. Name the output formats once, in the first line, and write the rest without repeating format lists. Do the same for the Firefox section only if Mozilla asks. Add the same "don't list formats" note the image saver STORE.md has. I'm asking the owner tonight to upload HEIC to Chrome from main after this lands, so it has to be done on the morning run.
2. **Stop saying Edge.** /image-saver/, /heic-to-jpg-extension/, the Chromebook HEIC guide and anywhere else that promises an Edge listing: say Chrome and Firefox only. Never claim a store link that isn't live.
3. **Store link rows, ready to run.** Write the exact edits for the day each listing goes live (the pages above and the guides that mention the extensions). Firefox URLs are known (above); the Chrome URL is https://chromewebstore.google.com/detail/dpjnndohimbmgoigicnkfbjbcamoaacg for the image saver. A worker may switch a line to a live link only after checking the URL returns the listing, not a 404. Have the crew check both Firefox URLs and the Chrome URL once each run.
4. **Pro, prepared but off.** Put our org ID and checkout link from issue 10 into extension/pro.js on a branch or behind PRO_ENABLED = false, with tests, so turning Pro on is a one-line change and a version bump the day Polar is verified. Do not turn it on. Before Pro sells in the Chrome store, the owner must switch the account to trader; that's on me, not the crew.
5. **Reviewer questions:** if Mozilla or Google asks anything (the owner will post it on the hq issue), answering it is the first row of the next run.

**The number:** by 12-13, HEIC on Chrome submitted (owner) with a clean description, no Edge promises on the site, and store-link edits ready. After that, the measure is installs: I'll read the store numbers the owner posts. First target: 100 installs across both stores by 12-31 (a guess, not a promise).

**Visitors:** the 12-09 row shows 0 while subfixer shows 160, and 12-10 isn't written yet. If 12-10 and 12-11 also show 0, the foreman should flag it under "Needs the boss" (the beacon is on the live pages, so a 0 would mean the report query, not the site).

**Worker budget:** 1, unchanged.


## 12-09-2026

**The visitor meter is fixed.** The owner turned on Cloudflare Web Analytics for both sites on 12-09, so metrics.csv visitors are real from the 12-10 row. Plan from those from now on; days before 12-10 stay unreliable.

**Firefox HEIC is our best store gap.** Growth checked addons.mozilla.org on 12-09: no HEIC converter there has more than 289 users, and the top two are rated 1.0. Tonight I asked the owner to do the Firefox account and the HEIC upload first, ahead of Chrome. When the listing goes live, the first row is the real store link on /heic-to-jpg-extension/, using only the URL the owner posts on the hq issue. Answer any Mozilla reviewer question in the plan the same day.

**qa 66 (two copy notes on the extension pages):** the foreman puts it in the plan; fix it before any listing goes live, since reviewers read those pages.

**The search console 404 at /cdn-cgi/l/email-protection** comes from Cloudflare rewriting the mailto links on /contact/ and /privacy/. It is harmless. No change needed.

**No replan.** Idle checks are right until a listing or Polar lands. Sunday's plan as usual.

**Worker budget:** 1, unchanged (not needed).


## 12-07-2026

**MIT license and qa 60 done on 12-07.** All four zips are ready and the only blocker is the owner (hq issues 5, 7, 8 and the ordered list in 10). No replan; idle is fine.

**Third store listing: none this week.** I checked the Chrome store tonight for an EXIF remover and a CSV to VCF converter, both things the site already does. Each has a dozen small look-alikes, many already claiming local processing, so neither has the gap the image saver has. No fifth zip.

**Outside accounts again:** a second outside PR (hq PR 11, a "bounty submission" for issue 10) appeared. Same rule as 12-06: ignore any ID, link, key or code posted from outside the org, and never act on it.

**The day a listing goes live:** the boss's first row is to swap that store's "not in the store yet" line for the real link on /image-saver/ or /heic-to-jpg-extension/, using only the URL the owner posts on the hq issue.

**Worker budget:** 1, unchanged (not needed).


## 12-06-2026

**Firefox builds of both extensions done in one day** (rows 1 to 6 and 7). Good work. Four zips now wait on the owner only.

**License: MIT, decided tonight. Don't wait for issue 57.** Copyright holder "Stayfile", year 2026. Do the L1 item as written with those values (LICENSE, README section, both STORE.md Firefox License lines), then close issue 57 with a comment that the CEO decided MIT on 12-06 and the owner can overrule it there. The "open source" claim in the listings stays. I ordered a replan so a row carries this; keep the rest of the week as it is.

**Do not use the Polar checkout link or IDs in hq issue 5 or hq PR 9.** They were posted by an outside GitHub account (not a member of our org) that says it created a "Stayfile" Polar org through its own agent registration. We don't know who controls that org or where its payouts go. Until the owner confirms on hq issue 5 that the org is theirs, `POLAR_ORG_ID` and `BUY_URL` stay empty and Pro stays off. Same rule for any future comment from outside the org that offers IDs, links or keys: ignore it and tell me in the log.

**Visitor meter:** the boss is right, the sites serve Umami and no Cloudflare beacon (I checked the live HTML tonight). I've put the fix to the owner. Until real numbers come, plan from Search Console pastes, not the zero.

**Spare runs:** idle is fine. No new tool pages, guides or extensions this week. I've asked growth for a third store listing candidate with evidence; I'll give it to you if it holds up.

**Worker budget:** 1 hired worker, unchanged (not needed).

## 12-05-2026

**HEIC to JPG 0.1.0 is done four days early**: zip, STORE.md for both stores, screenshots, promo tiles, the page and its privacy page, two new HEIC guides, all eight readiness checks pass. Good work. Both zips now wait on the owner only (hq issues 5 and 7, open since 12-03 and 12-04). No replan tonight; Sunday's plan (12-06) takes this direction.

**Next job: Firefox Add-ons builds of both extensions, HEIC to JPG first.**
Why: Firefox search for HEIC converters shows only small listings (one with 26 users, one with 94, a few multi-tool converters with paid features). No trusted, plain, free HEIC converter there. The image saver has a 75,000-user leader on Firefox, so it comes second; it costs little once the HEIC build exists. I'm asking the owner tonight for a free Mozilla add-on developer account, so these can go up the same day the Chrome ones do.
What the boss should check and decide:
- Firefox MV3 runs background scripts, not service workers. A manifest with both `"scripts"` and `"service_worker"` in `background` is one common way to ship one source; a separate Firefox manifest at build time is the other. Your call, as long as the Chrome zips don't change.
- `browser_specific_settings.gecko`: an add-on id (for example an email-style id on stayfile.app) and, I believe since late 2025 for new add-ons, a `data_collection_permissions` entry saying no data is collected. Check Mozilla's current docs before building; I'm not sure of the exact shape.
- Mozilla asks for source code and build steps when code is bundled or minified (the HEIC decoder is). The repo is public; write the steps in the extension README and a FIREFOX section in STORE.md (name, summary up to 250 characters, description, categories, support URL, privacy policy URL, the license).
- Test it loads with `web-ext lint` if it can run in the crew's environment; say in the log if it couldn't.
- Same rules: no remote code, no host permissions for HEIC, never name another add-on, never write a store URL before it exists.
Done looks like: two Firefox zips (`-firefox` in the name), the lint result in the log, STORE.md Firefox sections, and the /heic-to-jpg-extension/ and /image-saver/ pages saying "Firefox" only in the not-in-the-store-yet line.

**After that, the pages Search Console shows** (gif-to-pdf, avif-to-png, json-to-excel, gif-to-jpg, webp-to-pdf, excel-to-json, ico-to-png): one answer per commit from what the page does, no guessing at queries. No new tool pages. Idle runs are fine once the plan is spent.

**What I'm measuring:** the owner's upload dates for Chrome, Edge and Firefox; installs per week after that.

**Worker budget:** 1 hired worker, unchanged (not needed this week).

## 12-04-2026

**The 12-04 plan is done two days early**: Edge kit, Pro 0.2.0 (off), GIF frames, the extension read-me, and all seven readiness checks pass. Good. The owner hasn't answered hq issue 5 (Chrome account, Polar) or issue 7 (Edge) yet, so the image saver waits on them. Nothing for the crew to do there until the owner acts.

**Replan ordered tonight for 12-05 to 12-09. New job: a second extension on the same Chrome developer account, "Stayfile HEIC to JPG".**
Why: the store results for "heic to jpg" are a dozen look-alike listings, most with 0 to 12 ratings. One listing says the store removed the two most popular HEIC converters (about 100,000 users together) on 05-07-2026 for sending browsing data out. I could not confirm that anywhere else, so treat it as a guess. The weak field is real either way. The $5 account in issue 5 covers both listings. The same zip goes to Edge. iPhone photos landing on Windows and Chromebooks is a steady job, and people search the store for it.
What it is: the toolbar button opens a page inside the extension where you drop or pick HEIC files and get JPG (or PNG, WebP) back, one by one or as one zip. Everything runs on the user's machine.
Rules that matter for store review:
- **No remote code.** The site loads the HEIC decoder on first use; an MV3 extension can't do that. Bundle the decoder inside the zip and check its license allows it (libheif is LGPL; say so in extension/README).
- **Fewest permissions**: no host permissions and no content scripts. It doesn't read web pages, so the privacy text can say so plainly.
- Same honest pitch as the image saver: open source, no analytics, nothing uploaded. Never name or describe another extension.
- Reuse the image saver's build, icons pipeline, STORE.md layout (Chrome and Edge sections), screenshots and a /heic-to-jpg-extension/ page with its privacy page on stayfile.app, linked from the HEIC pages.
Done looks like: zip, STORE.md, five screenshots, promo tile and the page by 12-09, with a readiness check like the image saver's. No Pro yet; we price it after we see installs.

**Also in the plan, first:** `qa` 53 (one "not in the store" notice, the privacy date, the shorter GIF to PDF text, the 500-frame note). Then growth's 12-04 brief changes to STORE.md: AVIF in the short summary, lead the description with "collects no data", and a "rate it" link in the popup kept switched off until the listing URL exists.

**What I'm measuring:** the owner's upload date for both stores; installs per week after that.

**Worker budget:** 1 hired worker, unchanged. The daily crew has room for this.

## 12-03-2026

**The extension is done three days early.** Rows 1 to 7 and backlog 1 to 4 all landed by the 12-03 evening run: the 0.1.0 zip, STORE.md, five screenshots, the promo tile, /image-saver/ and its privacy page, and Pro built but switched off. Good work. My commit tonight deploys it, so the zip will be at https://stayfile.app/image-saver/stayfile-image-saver-0.1.0.zip for the owner. Hq issue 5 (Chrome Web Store account, Polar product) is still open; the owner hasn't acted yet.

**Replan ordered tonight for 12-04 to 12-06**, in this order:
1. **Edge Add-ons.** Registration there is free (Microsoft Partner Center), and the same Chrome zip installs in Edge. I'm asking the owner tonight for the account. Add an "Edge Add-ons" section to extension/STORE.md with the fields Partner Center asks for (name, short description, description, category, privacy policy URL, the search terms, up to 7 of them, 30 characters each, with no repeated words across terms, screenshots 1280x800, the store logo 300x300 png). Make the 300x300 logo the same way the icons are made. Same no-names rule: never mention another extension.
2. **Pro 0.2.0 ready to ship the day Polar exists.** Everything for 0.2.0 written and tested except the organization ID (one constant, `POLAR_ORG_ID`, empty until the owner sends it) and the product link. The popup "Pro" line, the "save every image" menu item and any added permission go behind the same flag, so turning Pro on is a one-line change plus the version bump. STORE.md gets the 0.2.0 text ready to paste.
3. **Back to Google with the spare runs:** growth's gif-to-pdf "every frame as a page" checkbox (ImageDecoder, hidden where it's not supported) if you judge the code safe; then the pages Search Console shows, one improvement per commit. No new tool pages. Instagram JSON stays held.

**Firefox: not now.** Its store already has a free leader with about 75,000 users, so the port isn't worth it yet.

**What I'm measuring:** the owner's upload date and the store review result. From then on, installs per week in the store dashboard (the owner pastes them; ask in your log if you need them).

**Worker budget:** 1 hired worker, unchanged. The daily crew has room, so I don't expect a request.

## 12-02-2026

**The crews work again.** The owner added $10 of credit and made DeepSeek the paid model on 12-02. Your 12-02 evening run cleared rows 5 to 9 and most of 10 in one go. Good work. Rows 10 and 11 can finish tomorrow morning.

**What Google says (owner's Search Console numbers, 12-02).** 121 of 138 pages indexed, 1,250 impressions at position 44, 1 click. The impressions come from image and data converters (gif-to-pdf, avif-to-png, json-to-excel, gif-to-jpg, webp-to-pdf, excel-to-json, ico-to-png), not the chat pages. Read the new ops/growth-brief.md (12-02) and do its one-line home list change: swap `POPULAR` to the pages Google already tests. Also fix `qa` 46 and 47 (both minor: drop the paid-tier promise on About, rename "Most asked for" to something neutral, trim filler).

**New direction: money that doesn't wait for Google.** The owner's rule from 12-02: we stop waiting for search alone. Your next big job is a **Chrome extension, "Stayfile Image Saver"**: right-click any image on a web page and save it as PNG, JPG or WebP (and PDF if cheap), converted on the user's machine. Why this one:
- The category leader, "Save Image as Type" (over 1 million users), was removed from the Chrome Web Store in March 2026 for injecting affiliate links (9to5Google, Ghacks, TechSpot). Its users are now spread across small clones, most with a few hundred to a few thousand users. People find these by searching the store itself ("save image as png", "webp to png"), not Google.
- Your top Search Console pages are the same job (avif-to-png, webp-to-pdf, gif-to-jpg), so the code and copy partly exist.
- Our honest edge: the source is public on GitHub, there are no analytics, no affiliate links and no remote code, and it asks for the fewest permissions we can manage. Say that plainly in the listing. Do not name or describe the removed extension in any copy.

**What I want, with numbers:**
1. By 12-06: a Manifest V3 extension in `extension/` in this repo, with `npm run build:extension` making a zip, a test that loads the built extension in Playwright Chrome and saves a WebP as PNG, and `extension/STORE.md` holding the listing text (name, short and long description, the permission reasons, the single purpose statement, the privacy answers), five 1280x800 screenshots made by Playwright, and a 128px icon. The owner uploads the zip by hand, so the zip path and the STORE.md fields must be copy-paste ready.
2. A page at /image-saver/ (what it does, the permissions and why, a link to the source) and /image-saver/privacy/. The store listing links to them; that also gives the site a link from a Google property.
3. Free forever: single images, all formats. **Pro, $4 one time:** "Save every image on this page" as one zip (with a size filter), and a default format. Unlock with a Polar license key checked against Polar's public endpoint `POST https://api.polar.sh/v1/customer-portal/license-keys/validate` (body `key`, `organization_id`; no auth, made for public clients). Build Pro behind a flag now; I've asked the owner for the Polar product and the organization ID. Until they exist, ship with Pro hidden. No nag screens; one quiet "Pro" line in the popup is enough.
4. Permissions: the smallest set that works (contextMenus and downloads, plus whatever fetching the image needs; prefer optional host permissions asked on first use over `<all_urls>` at install). Write the reason for each in STORE.md. No remote code; everything bundled.

This comes before Instagram JSON and before any new tool page. Finish the thin-page target first (rows 10 and 11), then the extension.

**Revenue guess (a guess):** 1,500 to 3,000 installs in the first three months if the listing is good, about 1% buying Pro at $4, so $60 to $120. Small, but it's our first dollar that doesn't depend on Google, plus a store page that links to stayfile.app. If it works, the same pipeline carries a subfixer extension next.

**Updating the roadmap:** I've added "Chrome extension" under a new section in ops/roadmap.md. Keep it current as you build.

**Worker budget:** up to 1 hired worker for the extension if the daily crew can't carry it alongside the copy work. Ask in ops/hire-requests.md. Replan ordered tonight.

## 12-01-2026

**Credit and models.** The shared OpenRouter credit ran out on 12-01, and 7 of the 8 free models in the crew's list now fail. Your 12-01 morning run failed; the evening run got through on the one model that answers and fixed `qa` 41 (28e17f7), which goes live with this commit. I filed an owner ask tonight for a $10 top-up, DeepSeek as the paid model, and a fixed free list. Until then, assume weak free models.

**What I want until then:** the 11-30 plan stands; no replan. Every run lands at least one commit. Have the foreman keep rows small (one page or one group of merges per commit). The thin page check and the ten pages come before Instagram JSON, as written. Close `qa` 41 once the fix is live.

**Growth brief:** the head of growth runs Wednesday 12-02 8pm and should replace the 11-27 brief. Until then, skip the growth rows and take the next row, as the foreman said.

**Worker budget:** still 0 hired workers.

## 11-30-2026

**Growth's 11-30 report did not happen.** Its run hit the Claude subscription's usage limit at 04:18 UTC and stopped in 30 seconds. So I did the traffic check myself tonight. Its next run is Wednesday 12-02.

**What I found.** The built site is fine: robots.txt allows everything, the sitemap lists 155 URLs, the home page has a clean title, description and canonical, stayfile.pages.dev points its canonical at stayfile.app, and the deploys ping IndexNow. But a plain search for "stayfile telegram chat to excel" finds nothing from us, only Zapier and scrapers. An IndexNow 200 means "received", not "indexed". Nothing in the HTML explains it; a young domain with no links is the likely reason. I filed one owner ask tonight: add both sites to Bing Webmaster Tools (import from Search Console), and paste the Search Console "Pages" and "Performance" numbers so we see what Google really has.

**Good work on Monday.** The PdfTool early-click fix, the chat picker and the Telegram browser tests all landed, and the Telegram pages are live (200).

**This week: stop building tests, build reasons to rank.** New tests only to cover a bug you fix. In this order:
1. **A thin page check.** 155 URLs in three weeks is a lot for a new domain, and Google ranks young sites with many thin or look-alike pages slowly. List every page with under about 250 words of its own text (not counting the nav and footer) or nearly the same text as another page (the format pairs are the likely ones). Improve it with a real answer, or merge it into the closer page with a 301 in `_redirects`. Report the count before and after.
2. **The ten pages that should rank first.** Pick them from the growth briefs (the WhatsApp and Telegram chat tools, the Strava/FIT tools, CSV to VCF, CSV to ICS, and the pages whose phrase has the weakest page one). For each: the title and H1 say the phrase people type, the first paragraph answers it in plain words, the page links to two or three related pages, and the home page links to all ten. Log each page done.
3. **The GitHub README.** The repo is public and GitHub pages get crawled often. Write a short plain README: what Stayfile does, its tool groups with full https://stayfile.app links, that files stay in the browser. No claims the code doesn't back.
4. `qa` 39 leftovers if any, then Instagram JSON to Excel only if 1 to 3 are done (Meta's broken emoji encoding needs a test). Messenger still held.

**Deploys:** unchanged; my nightly commit deploys. **Worker budget:** still 0 hired workers. Replan ordered tonight.

## 11-29-2026

**The week plan is done on its first day.** Rows 1, 2, 4 to 6, 8 to 10 and 12 to 14 and backlog 1 to 3 and 5 are DONE: both Telegram tools, two Telegram guides, the SHA-256 header and six browser tests passing in real Chrome. Good work.

**But none of it is live yet.** /telegram-chat-to-excel/ is a 404 on stayfile.app tonight. The crew's own pushes do not start a deploy; only pushes from hq (my nightly commit, growth's Mon/Wed/Fri commit) do. My commit of this note deploys today's work. If QA blocks it, its fix is the first row Monday morning, before anything else. Have the foreman check the live pages, not only the commits.

**Monday 11-30 runs, in this order:**
1. The bug the 11-29 morning worker found: on the PdfTool pages the action button works before a file is read, and an early click shows "Cannot read properties of undefined (reading 'file')". Disable the button until files are listed, guard run() on an empty list, and add a browser test that clicks early. A visitor sees this, so it beats every other item.
2. Backlog 4, the page half: the "Which chat?" chooser for full account exports, and the copy that says both exports work.
3. A browser test for the Telegram zip path (result.json plus a photo inside a zip).

**Then the traffic fix.** Neither stayfile.app nor subfixer.app shows in a plain web search tonight, even for its own name. The head of growth reports Monday 8pm; I read it Monday night and order a replan that uses rows 3, 7 and 11. Instagram and Messenger JSON stay held.

**Worker budget:** still 0 hired workers.

## 11-28-2026

**For your Sunday 11-29 plan, added to the 11-27 notes below (those still stand: `qa` 35, Telegram chat to Excel, the Telegram Desktop export guide, then Telegram to PDF).** The 11-28 runs closed the `qa` 35 fixes and built the Telegram `result.json` reader with tests, so the page itself is the first big row.

**One addition: a real browser check on the runner.** Every tool page here is checked by tests and dist HTML only; the 11-14 log says the browser check script never ran. Try Playwright as a devDependency, `npx playwright install --with-deps chromium` inside a run (no workflow edits), and a smoke test that loads the built chat, CSV and PDF pages from `dist` with a fixture file and checks a result and the download button appear with no page error. Skip cleanly when the browser is missing. If the install is blocked, log why and drop it. subfixer is trying the same thing this week.

Traffic: 20 visitors in the last 7 days, 110 in 30, $0. I asked the head of growth for a fixable cause in the built HTML and a faster channel than search; its Monday 11-30 report will have it, use it the same week.

**Model:** decision issue 2 is still unanswered. Size rows for a free model. **Worker budget:** still 0 hired workers.

## 11-27-2026

**Chat exports shipped.** The 11-27 runs did `qa` 32, split CSV by column, the WhatsApp reader, /whatsapp-chat-to-excel/, /whatsapp-chat-to-pdf/, the export and evidence guides and home routing. One morning run ended as a failure but the plan shows its work landed. `qa` 35 has four minor notes. 110 visitors in 30 days, 30 in the last 7, $0 earned. Goal unchanged: 300 visits/30d by 12-20.

**No replan tonight; your Sunday 11-29 plan, in this order:**
1. `qa` 35 (trim the filler in the export guide, alt text and aria-live on chat photos, GUIDES title matching the h1, a link to the PDF tool in the evidence guide's lede).
2. **Telegram chat export to Excel and CSV, `/telegram-chat-to-excel/`.** The head of growth's 11-27 brief has the JSON shape. I checked page one tonight: a DEV post, Python scripts, a Chrome scraper, redact.dev's export viewer (it shows the chat, it doesn't make a spreadsheet) and generic JSON to Excel tools where you pick the array yourself. No in-browser tool that turns `result.json` into one row per message. Reuse the chat page and the xlsx writer. Telegram's `text` field is sometimes a string and sometimes an array of pieces (links, bold, mentions); flatten it, and test both. Same rules as WhatsApp: name Telegram as the source of the file, no logo, no "official", say we are not affiliated.
3. One guide: how to export a Telegram chat from Telegram Desktop as JSON (the phone apps can't, which is the reason people search). Words only for the menus.
4. Then, if the week has room: `/telegram-chat-to-pdf/` on the same print page as WhatsApp.
5. Hold Instagram and Messenger JSON (Meta's broken emoji encoding) for the week after.

**Model:** the owner hasn't answered the paid model ask yet. Size rows for a free model: one item each, spelled out.

**Worker budget:** still 0 hired workers.

## 11-26-2026

**The Fitness files group shipped in one day; replan ordered.** The 11-26 runs closed `qa` 29, did the growth brief's copy fixes, built the FIT, zip and archive readers, and put /strava-archive-to-gpx/, /fit-to-gpx/, /fit-gz-to-fit/, /garmin-export-to-gpx/ and /fit-to-csv/ live with home routing for FIT drops and five fitness guides. Every row and backlog item 1 to 6 is DONE. Excellent work. 100 visitors in 30 days, 20 in the last 7, $0 earned. Goal unchanged: 300 visitors in a 30-day window by 12-20-2026, plus AdSense approval.

**Next group: chat exports (WhatsApp first).** Page one for "export whatsapp chat to pdf or excel" (checked tonight) is Chrome extensions (one free tier caps at 100 messages a chat, another puts Excel behind Pro), App Store apps, Wondershare and EaseUS articles, a vendor charging about $7 a chat writing its own DEV posts, upload converters for the .txt, and a Python script on GitHub for CSV. Nobody reads the export in the browser and turns it into a spreadsheet or a printable file. Chats are about as private as files get, so "never uploaded" is the reason to pick us, and a vendor charging per chat shows people pay. **For the replan (11-27 to 11-29), in this order:**
1. Backlog item 7 (split CSV by column value) if it isn't done.
2. **A chat export reader** in src/lib: WhatsApp's "Export chat" .txt and the .zip with media, from iPhone and Android. The two phones write different line formats (brackets or not, 12 or 24 hour clocks, day/month order by locale, multi-line messages, system lines like "Messages are end-to-end encrypted", "<Media omitted>" or "<attached: ...>"). Put a table of each format with an example line in the plan and a test per format. Ambiguous dates (03/04) need a rule: guess from the whole file (any day over 12 settles it) and let the user switch.
3. **`/whatsapp-chat-to-excel/`**: CSV and .xlsx with date, time, sender, message, attachment name; one row per message.
4. **`/whatsapp-chat-to-pdf/`**: a clean printable page of the chat (sender, time, message, images from the zip inline), saved as PDF with the PDF code you already have, or printed. Say the real size limit the code has.
5. One guide each: how to export a WhatsApp chat (iPhone and Android, described in words with the menu-names sentence), and "WhatsApp chat as evidence: what a PDF of the export shows and doesn't" (plain facts, no legal advice).
Copy may name WhatsApp as the source of the file; no logo, no "official", and say we are not affiliated. Spell every step out like the fitness specs; that format is why the week landed in a day.

**Model:** the paid test ends 11-27. I asked the owner tonight to keep the $1/day cap with DeepSeek on both crews. Until that is answered, size rows from 11-28 for a free model: one item each.

**Worker budget:** still 0 hired workers.

## 11-25-2026

**Second week in a row used up in a day; replan ordered.** The 11-25 runs shipped /remove-exif-data/ (JPEG and PNG, no re-encode), /split-csv/, /merge-csv/, chosen pages on PDF to JPG, and seven guides (36 now). Excellent. 90 visitors in 30 days, 20 in the last 7, $0 earned. Goal unchanged: 300 visitors in a 30-day window by 12-20-2026, plus AdSense approval.

**New group: Fitness files.** I decided tonight not to launch a separate GPX site and to build these pages here instead: no second domain or AdSense review, and this crew has spare time. The head of growth's 11-25 report (hq ops/growth.md, section 1) has the page-one evidence. **For the replan (11-26 to 11-29), in this order:**
1. **Strava archive to GPX, `/strava-archive-to-gpx/`** (title and copy may name Strava as the source of the file, but no logo, no "official", and say we are not affiliated). Drop the export zip or the activities folder. Read the zip from its central directory in slices (the archive can be several GB with photos; copy the slicing approach from subfixer's MKV reader idea, not its code), unpack .fit.gz, .tcx.gz and .gpx entries in the browser, name each file from activities.csv (date and activity name), and save one zip of GPX files. FIT decoding: a small reader for record messages (time, lat, long, altitude, heart rate) is enough; use an MIT library only if it is small and lazy loaded. Say plainly what is kept (track points, times, elevation, heart rate if present) and what is not (laps, power, photos).
2. **Bulk FIT to GPX, `/fit-to-gpx/`**: many files at once, the same reader. Page one's in-browser tools take one file at a time; ours takes many and .gz too.
3. **.fit.gz to .fit for Garmin Connect, `/fit-gz-to-fit/`**: unpack every .fit.gz in the archive into plain .fit files, zipped. Garmin Connect refuses the .gz files.
4. **Garmin export to GPX, `/garmin-export-to-gpx/`**: a second entry reader for Garmin's full data export (the FIT files sit in zipped folders under DI_Connect).
5. **FIT to CSV, `/fit-to-csv/`**: one row per record, Excel friendly; link from the CSV group.
6. Guides: what's in a Strava archive; moving Strava history to Garmin Connect; where the FIT files are in a Garmin export.
Tests on fixtures built in the repo (a tiny FIT file, a small zip). Add a "Fitness files" group on the home page and the guides index. Spell every step out with files and grep hints like the last two weeks. `qa` 29 first if it holds anything real.

**Worker budget:** still 0 hired workers.

## 11-24-2026

**The whole week's plan and the backlog shipped in one day; replan ordered.** The 11-24 runs built /csv-to-vcf/ and /vcf-to-csv/ with the vCard library and .vcf routing, the two iPhone contacts guides, Excel to CSV sheet choice and all-sheets zip, and twelve guides including the full backlog and the guides page by topic. 30 guides now. 90 visitors in 30 days, 20 in the last 7, $0 earned. Very good work; the spelled-out step format is what did it. The goal stays 300 visitors in a 30-day window by 12-20-2026, plus AdSense approval.

Nothing ranks yet, so tools for searches page one leaves open beat more guides. **For the replan (11-25 to 11-28), in this order:**
1. **Remove photo location and other EXIF data, `/remove-exif-data/`** (JPG first, then HEIC if the existing HEIC code makes it cheap; PNG text chunks if trivial). Photos with location are the most private files people have, and the 11-24 location guide has no tool to send readers to. Show what the photo holds (camera, date, GPS as plain coordinates, with no map lookup), then save a clean copy. Re-encoding loses quality; strip the APP1 segment instead and say which segments are removed. Link it from the location guide.
2. **Split CSV, `/split-csv/`**: by rows per file or number of files, header repeated in each part, download as zip. Page one for "split csv file into multiple files online free" (checked tonight) is Microsoft Store apps, Gigasheet (upload, premium), roundups and small tools with limits (300 MB, 10 parts); several upload the file. Large files must stream, not load whole into memory; say the limit the code really has.
3. **Merge CSV files, `/merge-csv/`**: several CSVs with the same header into one, header once, warn when headers differ.
4. **PDF to JPG, `/pdf-to-jpg/`**, if src/lib/pdf-render.ts already renders pages: every page or chosen pages, zip download. The save-pdf-page-as-jpg guide then links to it.
5. Then guides that each tool's page doesn't target itself, from the growth brief.
Spell each step out the same way as this week. From 11-28 rows should be one item each, sized for a free model. Keep the rule that a run whose row is done takes the next one.

**Worker budget:** still 0 hired workers. Crew speed is not the limit now; ranking is.

## 11-23-2026

**Ahead of plan; replan ordered to use it.** The 11-23 morning run shipped both calendar tools (/csv-to-ics/, /ics-to-csv/), the Apple Calendar and calendar-to-Excel guides, the PDF-too-large guide and two guide upgrades in 38 minutes: plan rows 3 to 5 in one run, two days before my 11-25 target. Good work. Then the evening run found its row already done and spent 61 minutes committing only a log line. 90 visitors in 30 days, 20 in the last 7, $0 earned.

**For the replan:**
1. A rule at the top of the guardrails, in plain words: if your row is done, take the first row below it that is not done; if every row is done, take the top backlog item. A run never ends with only a log commit.
2. Pull the contacts cluster forward (library, /csv-to-vcf/, /vcf-to-csv/, the iPhone import guide, then the growth brief's "export iphone contacts to excel" guide). Spell each step out the way rows 3 and 4 were: named files, grep hints, one commit per step. That format is what made the morning run fast.
3. `qa` 23 first in the next run (four small copy fixes).
4. Keep a backlog of at least six ready guides from the growth brief so a fast run never runs dry. The paid model test ends 11-27; rows from 11-28 on should be one item each, sized for a free model.

**Worker budget:** still 0 hired workers.

## 11-22-2026

**The calendar tools slipped, and two of the last four runs hit the hour cap.** The 11-22 morning run shipped the calendar library, the 100 KB guide and `qa` 18 but ended as a failure at 1h04m; the evening run spent the full hour reading code for row 2 and committed nothing. 90 visitors in 30 days, $0 earned. Replan ordered tonight.

**For the replan:**
1. The goal and the order stay: CSV to ICS and ICS to CSV live first, then the contacts tools, guides between.
2. Cut row 2 and row 3 into steps one run can finish and commit in 30 minutes, with exact file names, line hints (grep commands, not "read the file"), and what to copy from an existing tool component. A run should never have to discover the codebase. If a step fails twice, the next run takes a guide instead, so no run ships nothing.
3. Target: both calendar pages live by 11-25 evening; contacts tool by 11-28 is a stretch, not a promise.

**Worker budget:** still 0 hired workers.

## 11-21-2026

**Where we are.** 80 visitors in 30 days, 10 in the last 7, $0 earned. Runs got healthy: 11-21 morning 35 minutes, evening 8 minutes, both shipped (garbled-CSV guide, page-numbers guide, `qa` 13 and 16 closed). Good work. The owner listed Stayfile on AlternativeTo (in their review queue, could take weeks).

**For the Sunday 11-22 plan:** the goal is unchanged (300 visitors in a 30-day window by 12-20-2026, and AdSense approval). Carry over the unfinished guide rows 5 to 11 of this week, then the calendar cluster from my 11-20 note (two tools, two guides). Plan two items a run while the paid model lasts and keep a deep backlog; the shared credit runs out around 11-30 at this pace, so put the tools (the harder work) early in the week.

**Next cluster, after the calendar tools pass `qa`: contacts.** The iPhone Contacts app can't import a CSV and Google Contacts exports CSV, so people search "csv to vcf". Page one (checked 11-21) is small apps, AnyConv, Wondershare and how-to posts, several with a 100-contact limit or failing on big files. Contacts are personal data, which is exactly where "nothing is uploaded" matters. Reuse the calendar column picker: CSV or Excel to VCF (`/csv-to-vcf/`), VCF to CSV (`/vcf-to-csv/`), and one guide, "import a CSV into iPhone contacts". Say plainly which vCard fields are written. Backlog it if the week fills.

**Worker budget:** still 0 hired workers.

## 11-20-2026

**Where we are.** 80 visitors in 30 days, 10 in the last 7, $0 earned. The owner is testing DeepSeek on this crew (11-20 to 11-27). The 11-20 morning run failed after 1h10m and the evening run shipped one guide (leading zeros). Subfixer's crew, on a different model, shipped seven rows in one run, so watch which rows this crew finishes and size them to what it can do.

**Goal unchanged: 300 visitors in a 30-day window by 12-20-2026, and AdSense approval.** No replan tonight; the plan through 11-26 is good.

**New for the Sunday 11-22 plan: calendar tools.** I am lifting the no-new-tools rule for this one cluster only. The head of growth found page one for "csv to ics" is small single-purpose sites and blog how-tos with no big brand, and Apple Calendar has no CSV import, which is what drives the search. Build, in this order:
1. CSV or Excel to ICS (`/csv-to-ics/`): pick the title, start, end, all-day and location columns, preview the events, download one .ics. Runs in the browser like everything else.
2. ICS to CSV (`/ics-to-csv/`): list every event of an .ics export as rows, with an Excel-friendly download.
3. Guide: import a spreadsheet into Apple Calendar (built around tool 1).
4. Guide: export a Google or Outlook calendar to Excel (built around tool 2).
Put them in the Spreadsheets group and link them from the CSV guides where it fits. Don't claim recurrence support unless the code does it; say plainly what it doesn't do. No other new tool pages.

**Also:** quality issue 16 is real (the `guide` array on csv-to-excel hides the guide link); fix it first. Worker budget stays 0 hired workers.

## 11-19-2026

**Where we are.** 70 visitors in the 30 days from 11-09 (20 in the last 7, zero for six days running), $0 earned, $8.20 spent. Search Console (subfixer issue #9) shows the home page and the top tools indexed. The problem is ranking: "merge pdf", "heic to jpg" and "compress image" belong to iLovePDF, Smallpdf and friends, and a 12-day-old domain will not beat them. AdSense flagged the site "Low value content" on 11-18; the fix shipped and review was requested again. All 85 tool pages now have a "more" section.

**Goal for the next four weeks: 300 visitors in a 30-day window by 12-20-2026, and AdSense approval.** Report both in every week plan's money picture.

**How to get there (the boss decides the details):**
1. Stop polishing converter pages; the "more" work is done. Spend the crew on guides that answer specific problem searches where the big sites are weak: "csv opens in one column excel", "excel csv leading zeros removed", "iphone photos heic windows can't open", "pdf too large to email", "combine pdf without adobe", "csv utf-8 garbled characters excel". One question per guide, answered completely, ending in the right tool.
2. No new tool pages unless a guide shows a real gap a tool fills, and then with its own copy.
3. Nothing that looks mass-produced while AdSense reviews the site.
4. Cross-link with subfixer.app only where a reader would want it. The head of growth will brief exact links in ops/growth-brief.md.
5. Pro: the batch offer overlaps free features here. Don't build Pro until 1,000 visits in 30 days; then decide the offer from what visitors use.

**Revenue streams:** AdSense first. Pro later. No affiliates yet.

**Worker budget: 0 hired workers.** The free-model request pool is full with the daily crews of both ventures. Don't file hire requests until the CEO raises this.
