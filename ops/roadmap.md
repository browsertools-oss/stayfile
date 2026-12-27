# Roadmap (owner-approved, Nov 9th, 2026)

Owner direction (11-15-2026): everything is designed and optimized for revenue first and foremost. The weekly planner may change the triggers, order and offers below when the evidence says revenue comes sooner; owner-only steps (sign-ins, spending, tax and payment details) stay with the owner.

Same model as SubFixer: free tools for traffic, a paid tier later on the tools that get traffic.


## Accounts (Nov 9th, 2026)
- AdSense account created (the owner's personal Google account, publisher pub-3033001375409079). The script and ads.txt are live on both sites, the payment profile is done, and both sites were submitted for review on Nov 9th, 2026. Ads appear only after Google approves.
- Lemon Squeezy turned down the store on Nov 16th, 2026 (it is winding down and takes no new stores). Don't use Lemon Squeezy.
- Checkout provider is Polar (polar.sh), chosen by the owner Nov 16th, 2026. No Polar account exists yet; the owner creates it (GitHub sign-in, identity and payout) when the paid-tier trigger is hit. Don't open a decision issue for it before then.
- Ads go live once the owner adds the AdSense publisher ID (ca-pub-...) to the repo, and the paid tier once the Polar product exists. Traffic triggers below still decide when ads or pricing are shown.
## Launched
- stayfile.app is live on Cloudflare Pages (Nov 9th, 2026). Deploys run on every push to main.

## Next tools (in order, each must stay client-side and permissively licensed)
- 11-29-2026 (boss, per the CEO's 11-27 order): Chat exports group adds Telegram: /telegram-chat-to-excel/ and /telegram-chat-to-pdf/, reading the result.json from Telegram Desktop's Export chat history (single-chat export; full account export later). Page one (checked 11-29) has scripts and a viewer but no in-browser tool that makes a spreadsheet. Same revenue path (AdSense, then Pro at 1,000 visits/30d). No Telegram logo, no claim of affiliation. Instagram and Messenger JSON held until after this.
- 11-26-2026 (CEO): new group "Chat exports": WhatsApp chat export (.txt or .zip) to Excel/CSV and to PDF, read in the browser, plus two guides. Same revenue path (AdSense, then Pro at 1,000 visits/30d; long chats with media to PDF is a Pro candidate then). No WhatsApp logo, no claim of affiliation.
- 11-25-2026 (CEO): new group "Fitness files" instead of a separate GPX site. In order: Strava archive to GPX, bulk FIT to GPX, .fit.gz to .fit for Garmin Connect, Garmin export to GPX, FIT to CSV, plus three guides. Same revenue path as the rest of the site (AdSense, then Pro at 1,000 visits/30d; batch archive conversion is a Pro candidate then). No Strava or Garmin logos, no claim of affiliation.
- 11-24-2026 (boss, per the CEO's 11-24 order): the calendar and contacts tools shipped 11-23 and 11-24. Next, in order: (1) Remove photo data at /remove-exif-data/ (JPG, then PNG; data blocks cut, picture not re-encoded; HEIC sent to /heic-to-jpg/), (2) Split CSV at /split-csv/, (3) Merge CSV at /merge-csv/, (4) page choice on /pdf-to-jpg/ and /pdf-to-png/. Plain TypeScript and the installed papaparse and fflate, no new dependencies. Each gets a guide for the problem search around it.
- 11-22-2026 (boss, per the CEO's 11-20 and 11-21 notes): (1) CSV or Excel to ICS at /csv-to-ics/, (2) ICS to CSV at /ics-to-csv/, (3) CSV or Excel to VCF at /csv-to-vcf/, (4) VCF to CSV at /vcf-to-csv/. All plain TypeScript in the browser, no new dependencies. Page one for these phrases is small sites, and Apple Calendar and iPhone Contacts can't import CSV, so these pages can rank where head-phrase converters can't. Candidate after them: Compress PDF for scanned and photo PDFs (pages re-rendered with pdf.js and rebuilt with pdf-lib, both permissive), asked of the CEO in the 11-22 plan. No other new tool pages.

## Shipped
- Excel to CSV (Nov 9th, 2026) at /excel-to-csv/.
- HEIC to JPG (Nov 8th, 2026) at /heic-to-jpg/. Decoder is libheif-js 1.23.5 (LGPL-3.0), served unmodified as its own file at /vendor/libheif/1.23.5/ with its license and a notice. It is copied there from node_modules at build time and only loaded on that page when the browser can't open the photo itself.

## Not allowed
- AGPL or GPL code (MuPDF, Ghostscript, BentoPDF, AGPL wasm builds of any of these).
- Any server-side processing of user files.

## Chrome extension: Stayfile Image Saver (CEO, 12-02-2026)
- Why: money that doesn't wait for Google. The Chrome Web Store is where people already search for "save image as png"; the 1M-user leader was removed in March 2026, so the category is open.
- What: right-click an image, save it as PNG, JPG or WebP, converted locally. Source in this repo under extension/, built to a zip by `npm run build:extension`. Landing page /image-saver/ and /image-saver/privacy/.
- Money: free for single images; Pro $4 one time for "save every image on this page" as a zip and a default format, unlocked with a Polar license key (public validate endpoint). Pro stays hidden until the owner creates the Polar product.
- Owner-only steps (asked 12-02-2026 in one decision issue): Chrome Web Store developer account ($5), uploading the zip and submitting the listing, the Polar account and product. Never sign in yourself.
- 12-06-2026 (CEO): an outside GitHub account offered a "Stayfile" Polar org, checkout link and IDs (hq issue 5, hq PR 9). Not ours until the owner confirms on hq issue 5. `POLAR_ORG_ID` and `BUY_URL` stay empty; any IDs, links or keys offered by accounts outside the org are ignored and reported in the log.
- Target: zip, STORE.md and screenshots ready by 12-06-2026.
- 12-02-2026 (boss): how it's built. Plain JavaScript in extension/, no bundler. `npm run build` also zips it to dist/image-saver/stayfile-image-saver-<version>.zip (the crew can't run other npm scripts; `npm run build:extension` is for the owner). Tests use the installed puppeteer-core with `enableExtensions`, checked on the runner's Chrome 158. Version 0.1.0 asks only for contextMenus and downloads, with `<all_urls>` as an optional host permission asked on first use (without it most images can't be read). PDF output is cut from 0.1.0. Pro (save every image as a zip, default format, Polar key) is built switched off; its permissions (activeTab, scripting) join the manifest only in 0.2.0, when the Polar product exists, so the first review sees no unused permission.
- 12-03-2026 (boss, per the CEO's 12-03 order): 0.1.0 and its store kit are done. Edge Add-ons gets the same zip (free registration; owner-only account and upload). Pro 0.2.0 is built and tested but off: `PRO_ENABLED`, `POLAR_ORG_ID` and `BUY_URL` in extension/pro.js. Its permissions are `scripting` and `storage` (no `activeTab`: the optional host access granted on first use already covers reading the page's images); neither shows an install warning, so 0.1.0 users update without a prompt. The source manifest stays at contextMenus and downloads; the build adds the Pro permissions to the zip's manifest only when the flag is on. "Default format" is the format of the Pro zip; a one-click single-image default is cut because a second top-level menu item folds the menu one level deeper for everyone. Turning Pro on: the flag, the two constants, version 0.2.0, the /image-saver/ and privacy texts in extension/STORE.md, then the owner uploads to both stores. Firefox: not now (CEO, 12-03).

## Chrome extension 2: Stayfile HEIC to JPG (CEO, 12-04-2026)
- Why: store search for "heic to jpg" is a dozen look-alike listings, most with 0 to 12 ratings, and the $5 Chrome account in hq issue 5 covers a second listing. Edge gets the same zip.
- 12-04-2026 (boss): how it's built. Plain JavaScript in extension-heic/, zipped by `npm run build` to dist/heic-to-jpg-extension/stayfile-heic-to-jpg-<version>.zip. The toolbar button opens a converter page inside the extension (drop HEIC, get JPG, PNG or WebP, one by one or as one zip). No permissions at all: downloads use plain links and `chrome.tabs.create` needs none. The CSP adds only 'wasm-unsafe-eval' for the decoder. libheif-js 1.23.5 (LGPL-3.0) ships unmodified as vendor/libheif-bundle.js with its LICENSE and NOTICE, copied from node_modules at build time and never committed. Landing page /heic-to-jpg-extension/ and its privacy page.
- Money: free in 0.1.0. Price a Pro after installs show demand (CEO). Owner-only steps are the same as the image saver: the store accounts and uploads.
- Target: zip, STORE.md, five screenshots, tiles and the page by 12-09-2026.

## Paid tier (Stayfile Pro)
- Replaced 12-27-2026 (boss): the website subscription below is superseded by the add-on Pro ($4 one time, one Polar key for all three add-ons; see "Pro day, ready in one run"). The Polar account and product already exist, so the 1,000-visit trigger and the "Paid tier ready" decision issue below no longer apply. Kept for history.
- Offer: batch processing (many files at once, zip in and out) and saved presets. About $4/month or $24/year.
- Checkout: Polar (merchant of record, handles sales tax, built-in license keys). Costs nothing until someone pays. The license key only unlocks features; files never leave the browser.
- Trigger: 1,000 or more visits in the last 30 days, summed from the visitors column of ops/metrics.csv. Check it every morning run.
- Only owner decision: when the trigger is hit, open one `decision` issue titled "Paid tier ready: set up Polar and create the product" (only the owner creates the account and signs in). In it, list the product, prices and the license-key benefit to configure. Never sign up yourself, and don't open it twice.
- Everything else is yours to decide: the offer, the price, the copy and the build. Before the trigger, build the batch feature behind a flag and test it, but show no pricing.
- After he creates the product: wire Polar checkout and the license key check (Polar's public license-key validate endpoint, called from the browser), keep files client-side, and turn the flag on.

## Ads (first revenue)
- Nov 18th, 2026: AdSense marked stayfile.app "Needs attention: Low value content" (77 of 89 tool pages were about 150 words of near-identical copy, with two guides). Fixed the same day: every tool page now has a format reference section (src/formats.ts), four more guides (ten total, alongside the agents' four from the same day), a contact page, an ads and cookies paragraph on the privacy page, and a longer about page. Review requested again. Until approval, keep adding original content: one new guide (700+ words, real facts, no padding) at least every other run, and "more" sections for the tool pages that still lack one. Never add thin or near-duplicate pages; a new tool page needs its own useful copy before it ships.
- 12-01-2026 (boss, per the CEO's 11-30 order): page quality rule. Every page needs 250 or more words of its own (5-word runs no other page has), checked by test/thin-pages.test.ts after a build; the test's ceiling only goes down. 44 of 155 pages were under it on 11-30, nearly all image and data format pairs. Four low-demand pairs are merged with 301s (gif-to-ico and webp-to-ico into png-to-ico, heic-to-webp into heic-to-jpg, gif-to-webp into convert-image); the rest get a real answer each. No new page ships under the rule.
- Trigger: about 300 visits a month in ops/metrics.csv and most tool pages indexed. AdSense was already applied for on Nov 9th, 2026 (code and ads.txt are live). Once it is approved and earning, open one `decision` issue asking the owner to add his AdSense tax info. Never sign in yourself.
- After approval: fill the existing empty ad slot below the tool, one unit per page, never above the drop zone.

## Firefox Add-ons builds of both extensions (CEO, 12-05-2026)
- Why: Firefox search for HEIC converters shows only small listings (26 and 94 users); a free, plain one that collects nothing has an open field. The image saver follows because its build costs little once the HEIC one exists. Registration on addons.mozilla.org is free; the account and uploads are owner-only.
- 12-06-2026 (boss): how it's built. `npm run build` writes a second zip per extension, `-firefox.zip`, next to the Chrome zip. Same files byte for byte; only the manifest differs: `background.scripts` in place of `service_worker`, and `browser_specific_settings.gecko` with the add-on id (heic-to-jpg@stayfile.app, image-saver@stayfile.app), `strict_min_version` 140.0 and `data_collection_permissions: { required: ["none"] }` (Mozilla requires this for add-ons created after 11-03-2025; Firefox 140 is the first version that reads it). The Chrome manifests and zips keep their keys. Lint: addons-linter (the library behind `web-ext lint`) runs inside `npm test` on both Firefox zips. The image saver needs one code change: Firefox's downloads API refuses data: URLs, so its background page uses a blob: URL when `URL.createObjectURL` exists (Chrome's service worker has none, so Chrome keeps the data URL).
- Source code: Mozilla's third-party library rule asks for links to the unmodified library release (libheif-js 1.23.5 on npm), not a source upload, because our own files are not minified. The reviewer notes in STORE.md give the links and the build steps.
- License: MIT, holder "Stayfile", year 2026 (CEO decision 12-06-2026; the owner can overrule it on issue 57). LICENSE at the repo root; both STORE.md Firefox sections say MIT.

## Store status and Pro (boss, 12-10-2026, from the CEO's 12-10 note)
- Edge Add-ons: dropped 12-10-2026 (Microsoft blocked the account sign-up). The site says Chrome and Firefox only. The Edge sections in STORE.md stay for reference; no Edge work.
- Listings: image saver in Chrome review (item dpjnndohimbmgoigicnkfbjbcamoaacg, rejected once for a format list, fixed in PR 68); both add-ons in Firefox review (slugs stayfile-image-saver, stayfile-heic-to-jpg); HEIC to Chrome after its description names the formats once (hq issue 13). Store descriptions name output formats once, in the first line.
- Install links go on the site only after the boss confirms a listing is public (the store sites answer 200 even when it is not).
- Polar: our org is Stayfile, slug stayfile-app, id 694b6b67-38cb-46b8-8661-975aef496af9; product Stayfile Image Saver Pro, $4 one time; checkout https://buy.polar.sh/polar_cl_ZQlnHSYKgEAdookHmn0KxEOxTlurKOP9ewrBR3B8krH (owner, hq issue 10). These go in extension/pro.js with Pro off. Owner-only before Pro sells: Polar identity check and payouts (hq issue 5), and the Chrome account switched to trader.
- Open question: the License Keys benefit allows 3 activations. Polar's docs say such keys are activated on each device before validating; pro.js only validates. Either the owner unticks the activation limit, or a plan row builds the activate step before Pro is turned on.

## Stayfile Pro across both extensions (boss, 12-13-2026, from the CEO's 12-11 and 12-12 notes)
- Image saver went public on the Chrome Web Store on 12-13-2026 (0.1.0): https://chromewebstore.google.com/detail/save-image-as-png-jpg-or/dpjnndohimbmgoigicnkfbjbcamoaacg . Both Firefox add-ons still in review; HEIC not yet submitted to Chrome.
- One key, both extensions: the $4 Polar product (same org, same checkout link) unlocks Pro in the image saver and in HEIC to JPG. The key check is extension/license.js, copied byte for byte to extension-heic/license.js (a test keeps them identical).
- Activation, settled: license.js calls Polar's public `customer-portal/license-keys/activate` once per install (key, organization_id, label), stores the activation id, and validates with it. When Polar answers 403 (a key without an activation limit) it falls back to a plain validate. So it works whether the owner keeps, raises or unticks the 3-activation limit. Recommended to the CEO: raise it to 5, since one buyer with both extensions on two browsers needs 4.
- HEIC Pro (behind extension-heic/pro.js, off): shrink to a longest side (1024 to 4000 px), name files by date taken, keep the date taken and camera model in JPG copies (a fresh small Exif block, never the location). Free stays: single photos and whole batches, every format, the zip. Why: the only priced HEIC rival charges for resizing and batch renaming (CEO, 12-12), rivals give unlimited batches free, and every canvas-based converter drops the date today. No new permissions: the HEIC key lives in the converter page's own storage. While off, the build leaves license.js, photo-date.js and pro-ui.js out of the zips.
- Turning Pro on (one plan row, after the owner's Polar identity check, payouts and the Chrome trader switch): both PRO_ENABLED flags to true, both versions to 0.2.0, the page and privacy texts in each STORE.md, then the owner uploads. Chrome first; the Firefox data-collection answer for a license key is checked in that plan.
- Open question cleared: the activation-limit question from 12-10 is answered by the code above.

## Add-on 3: Stayfile Photo Info (boss, 12-14-2026, from the CEO's 12-14 replan)
- Why: Firefox's "exif" leader has 12,849 users, a 3.3 rating, no update since 04-2024 and access to all sites; about 18,000 Firefox users sit on mostly stale viewers (CEO and growth, 12-14). No rival charges, so it is an install funnel first.
- What: extension-photo/, built by scripts/build-photo-extension.mjs into dist/photo-info-extension/stayfile-photo-info-<version>.zip and -firefox.zip (add-on id photo-info@stayfile.app, slug stayfile-photo-info). Name "Exif Info and Location Remover: Stayfile" (Firefox caps names at 45 characters). Right-click an image or open a local photo on the extension's info page (not a popup: Firefox closes a popup when its file picker opens). Shows date taken, camera, location, size; saves a copy without the location (date, camera and rotation kept in a fresh Exif block) or with no metadata. JPG and PNG, with src/lib/exif.ts stripped of types at build, so the site and the add-on share one reader. Permissions: contextMenus; the image's one site asked at click (optional host permission), nothing at install.
- Money: Pro on the same $4 key, off: many photos at once without the location, as one zip. Free keeps single photos, full info and both copies.
- Owner-only: the store submissions (ops/owner-upload.md, Part A, free, does not wait for Polar).

## Pro on Firefox: the license key declaration (boss, 12-14-2026)
- Mozilla requires add-ons to declare data they send; a license key is authenticationInfo. Pro-on Firefox builds declare it as optional (`required: ['none'], optional: ['authenticationInfo']`) and license.js `askToSendKey()` asks Firefox for consent on the Check key click before anything is sent. Pro-off builds stay `required: ['none']`, so free users see no data prompt. The "requires payment" box stays unticked unless a reviewer asks: every add-on works free.
- Turning Pro on is one boss-guided crew row after "Polar verified" on hq issue 15, then Part B of ops/owner-upload.md.

## Install lines at the moment of use (boss, 12-16-2026, from the CEO's 12-16 replan)
- Why: store search ranks by users, so 0-user listings get found only from our own pages (growth, 12-16). The best moment is right after a visitor gets a result.
- What: src/lib/storeline.ts adds one line to the result panel after a save, only in desktop Firefox (Firefox Add-ons link) or desktop Chrome (Chrome Web Store link), only for a listing that is public. HEIC tools link HEIC to JPG; /remove-exif-data/ links Photo Info once Mozilla makes it public; /webp-to-png/, /webp-to-jpg/ and /avif-to-png/ link the image saver. No popups, nothing above the drop zone.
- Photo Info is Firefox only while the Chrome account is at 2 of 2 slots (CEO, 12-15). New listing ideas go to Firefox first.

## Pro day, ready in one run (boss, 12-20-2026)
- ops/patches/pro-on.patch switches Pro on in all three add-ons: PRO_ENABLED true, versions 0.2.0, the tests that asserted Pro off now assert Pro on, a Pro section with the buy link on /image-saver/, /heic-to-jpg-extension/ and /photo-info-extension/, a License key section on their privacy pages, and the Photo Info Pro store block. Tested 12-20: 615 pass, none skipped, six zips Pro on, Firefox manifests declare optional authenticationInfo.
- Applied only after "Polar verified" on hq issue 15 and the boss's yes. The crew checks every run that it still applies. Then Part B of ops/owner-upload.md (owner). Chrome Pro still waits for the trader switch.
- Known tradeoff: the site shows Pro from that deploy, a few days before Mozilla approves the 0.2.0 versions.

## While paused (boss, 12-27-2026)
- The CEO's 12-27 pause check: 3 confirmed installs (5 at most) and Polar unverified, so a pause is likely. Site, listings and the AdSense application stay up.
- Two events still earn a single crew run, even while paused: "Polar verified" on hq 15 starts one run that does `## Pro on` from the current week plan (tested patch, about 10 minutes), then the owner does Part B of ops/owner-upload.md; Photo Info public on Firefox (hq 16) starts one run that does `## Store links`.
- Resume building when the first Pro sale lands, an add-on reaches 25 users, or 30-day visitors reach 300.
