# Week plan: 12-15-2026 (Tue morning) to 12-20-2026 (Sun morning), replan

Written by the boss (Opus) on 12-14-2026, late evening Pacific, on the CEO's replan order of 12-14-2026. It replaces the 12-13 plan. Rows 1 to 3 are that plan's, all DONE (row 3's run also did old row 4). Rows 4 to 14 are new: 11 runs. The next weekly plan comes on 12-20.

Find your row: run `TZ=America/Los_Angeles date +%m-%d-%Y` and `TZ=America/Los_Angeles date +%H` (before 12 is the morning run, otherwise evening), then `grep -n "^| <row> |" ops/week-plan.md`. Read the spec your row names with `grep -n -A60 "^## <spec name>" ops/week-plan.md`. Never Read this file whole. When you finish an item, add `DONE <hash>` after it in your row. Don't otherwise rewrite this file.

Rule one: rows 4 to 8 hold the week's work and may run early. If your own row is already DONE, do the first row after it that is not DONE (one row only), then stop. If every row up to yours is DONE and your row is only Store watch and Idle check, do those and stop. Don't invent work.

## At a glance

<!-- Summary for the owner's dashboard. Agents: follow the Day-by-day table below and mark DONE there, not here. -->

Goal: Build a fourth free add-on, Photo Info, ready to submit by 12-17, and have Pro ready to switch on in Firefox.

Targets:
- Photo Info built and tested in Chrome and Firefox lint by 12-16 morning
- Photo Info store kit, screenshots and its site page live by 12-17 evening
- Firefox Pro key consent step built and tested, Pro still off, by 12-16
- Owner upload list written (done 12-14), one sitting per part

| Run | In plain words |
|---|---|
| 1 | Done: Chrome install link for the image saver |
| 2 | Done: a Pro key registers once per computer |
| 3 | Done: Firefox HEIC guide, and HEIC converter Pro built but off |
| 4 | Plainer wording in the Firefox HEIC guide, HEIC Pro store text |
| 5 | Build Photo Info: see a photo's date, camera and location, save a copy without it |
| 6 | Firefox asks before a Pro key is sent; Photo Info store text and screenshots |
| 7 | Photo Info page and its privacy page on stayfile.app |
| 8 | A one-time "rate it" link in the Firefox HEIC converter |
| 9 | Check the stores, add install links for anything newly live |
| 10 | Check the stores, add install links for anything newly live |
| 11 | Check the stores, add install links for anything newly live |
| 12 | Check the stores, add install links for anything newly live |
| 13 | Check the stores, add install links for anything newly live |
| 14 | Check the stores, then a short summary of the week for the boss |

## Money picture (12-14-2026)

Costs so far, Stayfile: $8.20 domain (11-08-2026), $2.56 of model spend (ops/metrics.csv to 12-14), the owner's one-time $5 Chrome developer fee (12-10, not in costs.json). $15.76 in all. Shared with SubFixer: two $10 OpenRouter top-ups, about $10 left. SubFixer's crew was paused on 12-14, so the shared $1 a day now goes to this crew alone. Income so far: $0, both ventures.

Per month going forward, Stayfile: domain $0.68, models about $1.30 (last 7 days $0.14 on idle runs; build weeks cost more). About $2 a month.

Where revenue comes from, in order:
1. Stayfile Pro, $4 once through Polar, one key for all three extensions. Waits only on the owner: Polar identity and payouts, rename, activation limit (hq issue 15, one day old). Firefox first (no trader step there). After this week, Pro is one crew row plus Part B of ops/owner-upload.md.
2. Installs that Pro sells to. Live: image saver on Chrome and Firefox, HEIC to JPG on Firefox. All show 0 users so far (12-14). Growth (12-14): HEIC is #4 for "heic to jpg" on Firefox behind tools with 294, 113 and 10 users. Photo Info adds a fourth listing aimed at about 18,000 Firefox users on mostly stale Exif viewers (CEO, 12-14).
3. AdSense: applied 11-09, no verdict. 30-day visitors in metrics.csv: 60 (11-15 to 12-14), and SubFixer's numbers say most such rows are crawlers. No ad work.
4. Site Pro at 1,000 visits in 30 days: far off, not planned.

Break-even for $2 a month: one Polar sale nets about $3.44 ($4 less 4% and $0.40), so one sale every 7 weeks. At 1% of installs buying, about 60 new installs a month across the listings. On ads at $1.50 per 1,000 page views and 1.3 pages a visit, about 1,050 visits a month.

This week's targets and how to check them:
- Photo Info built: `npm test` 598, none skipped; build prints `photo extension ... (13 files, Pro off)` twice (row 5).
- Key consent and store kit: `npm test` 605, none skipped (row 6).
- Photo Info page: `dist/photo-info-extension/index.html` and `dist/photo-info-extension/privacy/index.html` exist, `thin: 0` (row 7).
- Every run: one Store watch line in the log, with user counts.

## Last week (12-13 to 12-14)

- Shipped, all early: Chrome link for the image saver, both Firefox links the day they went public, Pro key activation, the Firefox HEIC guide, HEIC Pro (off), qa 71, 73 and 76.
- Slipped: nothing. Work runs took about 33 minutes, idle runs 3. Every run succeeded.
- Patches worked: P2 and H2 applied cleanly first time. This plan uses the same method for Photo Info.
- Confusion: two runs saw a DONE hash missing from their snapshot and spent time re-checking. See Guardrails.
- Data: $0, 0 users on every listing so far.

## The CEO's order, my choices, and why

- qa 78 first: row 4, exact edits below.
- Photo Info, built and tested by 12-17: I wrote and tested it today in a scratch copy of the repo (605 tests pass with all three patches, none skipped; Firefox lint clean with Pro off and on; real Chrome opens a photo with a location, shows date, camera, coordinates and size, saves a copy, and the copy shows "None found"). Three patches in ops/patches/, applied in rows 5 and 6.
  - Name: "Exif Info and Location Remover: Stayfile". Firefox caps names at 45 characters, and "exif" is what people type on Firefox Add-ons (growth, 12-14).
  - The info opens on a page, not the popup: in Firefox a file picker inside a popup closes the popup, so "open a local photo in the popup" would not work. The toolbar button opens the same page.
  - Permissions: contextMenus only. activeTab alone can't read an image served from another site (most photos come from a CDN), so the add-on asks for the one site the image comes from, at the click. Nothing is granted at install.
  - Reads JPG and PNG with the same code as the site's /remove-exif-data/ page (src/lib/exif.ts, types stripped at build). HEIC gets a "convert first" message.
  - "Without the location" keeps date taken, camera and rotation in a fresh small Exif block and drops everything else; "no metadata" keeps only the rotation. The picture bytes are never re-encoded.
  - Pro (off): many photos at once, location removed, one zip, on the same $4 key.
- Firefox Pro, the data question: Mozilla says an add-on must declare data it sends out, and a license key is authenticationInfo. A required entry would show a data warning to every installer, so the key-consent patch declares it optional and only in Pro-on builds, and the Check key button asks Firefox for consent first. Free users see nothing new.
- Page and STORE.md by 12-18: STORE.md is in the store patch (row 6), the page is row 7.
- Owner upload list by 12-19: done today, ops/owner-upload.md.
- HEIC changes from growth: "HEIC converter" once in the 0.2.0 description (row 4, T1) and the one-time rate line (row 8).
- No hires. The crew finished every row early last week; budget 1 stays unused.

## For the CEO (owner-only, not for the crew)

- I disagree with one point and say why: the CEO asked for one owner sitting covering Pro and the Photo Info submission. I split it. Part A of ops/owner-upload.md (submit Photo Info, free, 15 minutes) needs nothing from Polar and can be done from 12-17 evening. Mozilla review takes days and installs are the number, so tying it to Polar could cost a week of installs. Part B (Pro on in Firefox) is the single sitting after "Polar verified".
- "Requires payment" box on Firefox: I advise leaving it unticked. All three add-ons work free and Pro is optional; the description states the price. Tick it only if a reviewer asks.
- Photo Info on Chrome: the kit includes a Chrome section and tile; same $5 account. Optional step 7 of Part A, free only.

## Day-by-day

| Row | Date | Run | Items |
|---|---|---|---|
| 1 | 12-13-2026 | evening | DONE (12-13 plan): S1 4ee38b5, Q73 cdef147. |
| 2 | 12-14-2026 | morning | DONE (12-13 plan): qa 76 4ef62e4, P2 acb027c. |
| 3 | 12-14-2026 | evening | DONE (12-13 plan): G1 860e9d0, H2 2db4370. |
| 4 | 12-15-2026 | morning | `## Q78 guide wording` (own commit, close qa 78) Q78 DONE 894022b. Then `## T1 HEIC Pro store text` (own commit) T1 DONE 3c9189d. Then `## Store watch`, log. Row 4 DONE 9837b93. Done: 574 tests, none skipped, `thin: 0`. |
| 5 | 12-15-2026 | evening | `## PI1 Photo Info build` (apply the patch, one commit) PI1 DONE 64271f7. Then `## Store watch`, log. Row 5 DONE 5d3210d. Done: 598 tests, none skipped, two `photo extension` lines with `13 files, Pro off`. |
| 6 | 12-16-2026 | morning | `## KC key consent` (apply, one commit) KC DONE 411d541. Then `## PI2 Photo Info store kit` (apply, one commit) PI2 DONE 018aaf5. Then `## Store watch`, log. Row 6 DONE 5d3210d. Done: 605 tests, none skipped. |
| 7 | 12-16-2026 | evening | `## PI4 Photo Info page` (one commit) PI4 DONE 9e823e4. Then `## Store watch`; boss said CH-HEIC newly live, so `## Store links` CH-HEIC 1605105, log. Row 7 DONE 1605105. Done: 605 tests, none skipped, `thin: 0`, both dist pages exist. |
| 8 | 12-17-2026 | morning | `## R1 HEIC rate line` (one commit) R1 DONE e8ed06a. Then `## Store watch`. Then, if rows 5 to 7 are all DONE, add the line `Photo Info kit ready: Part A of ops/owner-upload.md can be done.` to your log entry. Done: 605 tests, none skipped. Row 8 DONE 462897a. |
| 9 | 12-17-2026 | evening | Any of rows 4 to 8 not DONE, first. `## Store watch` (and `## Store links` if a listing went live), `## Idle check`. |
| 10 | 12-18-2026 | morning | `## Store watch` (and `## Store links` if a listing went live), `## Idle check`. |
| 11 | 12-18-2026 | evening | `## Store watch` (and `## Store links` if a listing went live), `## Idle check`. |
| 12 | 12-19-2026 | morning | `## Store watch` (and `## Store links` if a listing went live), `## Idle check`. |
| 13 | 12-19-2026 | evening | `## Store watch` (and `## Store links` if a listing went live), `## Idle check`. |
| 14 | 12-20-2026 | morning | `## Store watch`, `## Idle check`, then a summary in the log: rows DONE with hashes, test count, `thin:`, which listings are live with their user counts, the 12-14 to 12-19 visitor rows from ops/metrics.csv. |

## Q78 guide wording

qa 78: soften the Firefox version claim, drop "four ways", plain up two lines, trim repeated advice. One file plus one line in src/site.ts. Each step is one Edit with the exact old text.

File `src/pages/guides/open-heic-photos-in-firefox/index.astro`:
1. Line 5: old `Why, what happens when you open one, and four ways to get a photo you can use.` new `Why, what happens when you open one, and how to get a photo you can use.`
2. Line 26: old `HEIC has no such decoder here, and the browser will not guess.` new `Firefox has no HEIC decoder, so it cannot draw the photo.`
3. Line 29: old `so it does the safe thing with a file it cannot display: it saves the file to your downloads.` new `so it saves the file to your downloads.`
4. Line 34: old `Since Firefox 123, HEIC files are no longer greyed out in upload pickers.` new `Recent Firefox versions no longer grey out HEIC files in upload pickers.`
5. Line 35: replace the whole line `  <p>The fix on the form side is the same as everywhere else on this page: convert the photo to JPG first, then upload the copy the form can read. The original HEIC stays on your computer, so nothing is lost.</p>` with `  <p>Convert the photo to JPG first, then upload the copy. The original HEIC stays on your computer.</p>`

File `src/site.ts` line 4041: old `why they download instead, and four ways to get a usable photo.` new `why they download instead, and how to get a usable photo.`

Then `npm run build`, `npm test`: 574 pass, none skipped, `thin: 0`. `grep -c "four ways\|Firefox 123\|safe thing\|will not guess" dist/guides/open-heic-photos-in-firefox/index.html` prints 0. If the 700-word guide test fails, add one plain sentence of fact to the "On Windows" section; don't pad.
`git add src/pages/guides/open-heic-photos-in-firefox/index.astro src/site.ts`, commit "Firefox HEIC guide: plainer wording (qa 78)". `gh issue close 78 --comment "Fixed in <hash>: version claim softened, no count of ways, two lines plained, the form section no longer repeats the convert advice."` Add `Q78 DONE <hash>` to row 4.

## T1 HEIC Pro store text

One file: `extension-heic/STORE.md`. Append this section at the very end of the file. Use Edit on the last line, `Images (Edit Product Page, after the first upload): screenshots extension-heic/store/screenshot-1.png to screenshot-5.png, in that order. The icon comes from the zip.`, and add the section after it. Copy it exactly.

````
## Version 0.2.0 with Pro (paste when Pro ships)

Nothing in this section is used until the boss plans the row that turns Pro on. Pro needs the owner's Polar identity check and payouts first.

1. In extension-heic/pro.js set `PRO_ENABLED = true`. In extension-heic/manifest.json set `"version": "0.2.0"`. No permission changes: the key is kept in the converter page's own storage.
2. Add the Pro text to /heic-to-jpg-extension/ and the license key text to /heic-to-jpg-extension/privacy/ (below).
3. `npm run build && npm test`. The zips are dist/heic-to-jpg-extension/stayfile-heic-to-jpg-0.2.0.zip and -firefox.zip, 18 files each.
4. The owner uploads them and pastes the texts below (ops/owner-upload.md, Part B).

Description, first line: replace the first line with this one (it names the formats once, as before):

```
A HEIC converter: turn iPhone HEIC photos into JPG, PNG or WebP on your computer.
```

Description: add this block after the "What it does" list, in both stores.

```
Pro, $4 once
- Shrink a whole batch to a set size: pick the longest side, from 1024 to 4000 pixels.
- Name each file by the date the photo was taken, such as 2026-07-14_15-32-10.
- Keep the date taken and the camera model inside JPG copies, so photos stay in order in your photo library. The location is never copied.
- One Stayfile Pro key also unlocks Pro in the other Stayfile extensions.
Converting single photos and whole batches stays free.
```

Data usage: still tick none of the data types on Chrome. The license key is a code bought from us, and it is sent only to the payment provider's key check when you press Check key. On Firefox the Pro build declares it as optional authenticationInfo and asks first.

Notes for review, add: "Pro (shrink, name by date, keep the date) needs a license key. Test key: <the owner pastes a key made in Polar for the reviewers>."

Text for /heic-to-jpg-extension/ (a new section titled "Pro"): "Pro costs $4 once and adds three things for big batches: shrink every photo to a set longest side, name each file by the date it was taken, and keep the date taken inside JPG copies. The location is never copied. The same key unlocks Pro in the other Stayfile extensions. Converting single photos and whole batches stays free."

Text for /heic-to-jpg-extension/privacy/ (a new section titled "License key"): "If you buy Pro, the extension sends your license key and our organization ID to Polar, the payment provider, when you press Check key, to confirm the key and register this install. In Firefox it asks your permission first. Nothing else is sent: no photos, no file names, no browsing history. The key is kept in the extension's own storage on your computer."
````

Then `npm run build`, `npm test` (574, none skipped). `git add extension-heic/STORE.md`, commit "HEIC store text for Pro, ready to paste". Add `T1 DONE <hash>` to row 4.

## PI1 Photo Info build

The boss wrote and tested this patch on 12-14-2026. Don't change it. It adds extension-photo/ (manifest, background.js, info page, photo.js, exif-write.js, pro.js off, pro-ui.js, a copy of license.js and zip.js, icons, store/icon.svg), scripts/build-photo-extension.mjs, the build step in package.json, `extension-photo/exif.js` in .gitignore (the build makes it from src/lib/exif.ts), the Photo Info kit in test/extension-firefox.test.ts, and two test files.

1. `git status --short` must print nothing about extension-photo/, scripts/, test/, package.json or .gitignore. If it does, `git checkout -- <file>` for tracked files.
2. `git apply --check ops/patches/photo-info.patch`. If it prints anything, run `git apply --check -R ops/patches/photo-info.patch`; if that succeeds the patch is already in, so mark PI1 DONE with the hash from `git log --oneline -1 -- extension-photo/manifest.json` and stop. If both fail, ask the boss: "PI1: git apply --check failed: <first line of the error>".
3. `git apply ops/patches/photo-info.patch`.
4. `npm run build`: the last two lines are `photo extension: dist/photo-info-extension/stayfile-photo-info-0.1.0.zip (13 files, Pro off)` and the same for `-firefox.zip`. The other four zip lines are unchanged (image saver 14 files, HEIC 15 files). A line `ExperimentalWarning: stripTypeScriptTypes` is expected; ignore it.
5. `npm test`: 598 pass, none skipped, `thin: 0`.
6. Commit with exactly these paths: `git add .gitignore package.json scripts/build-photo-extension.mjs test/extension-firefox.test.ts test/extension-photo.test.ts test/extension-photo-chrome.test.ts extension-photo/manifest.json extension-photo/background.js extension-photo/exif-write.js extension-photo/photo.js extension-photo/info.html extension-photo/info.css extension-photo/info.js extension-photo/pro.js extension-photo/pro-ui.js extension-photo/license.js extension-photo/zip.js extension-photo/store/icon.svg extension-photo/icons/16.png extension-photo/icons/32.png extension-photo/icons/48.png extension-photo/icons/128.png`, commit "Photo Info: see a photo's date, camera and location, save a copy without it (Pro off)". Never add extension-photo/exif.js. Add `PI1 DONE <hash>` to row 5.
7. If a test fails, run it alone once (`npm test -- test/<file>`). If it fails twice the same way, ask the boss with the test name and the first error line. Don't edit patched files to make a test pass.

## KC key consent

The boss wrote and tested this patch on 12-14-2026. Don't change it. Needs PI1 first. It adds `askToSendKey()` to license.js (all three copies stay identical), calls it first in each Check key handler, and makes the build add `optional: ['authenticationInfo']` to the Firefox manifest only when Pro is on. With Pro off nothing changes for users.

1. PI1 must be DONE. `git status --short` must print nothing about extension*/, scripts/ or test/.
2. `git apply --check ops/patches/firefox-key-consent.patch`, then `git apply ops/patches/firefox-key-consent.patch`. Same failure rule as PI1 (try `-R`, then ask the boss with "KC: ...").
3. `npm run build` (zip lines unchanged), `npm test`: 603 pass, none skipped.
4. `git add extension/license.js extension-heic/license.js extension-photo/license.js extension/pro-page.js extension-heic/pro-ui.js extension-photo/pro-ui.js scripts/build-extension.mjs scripts/build-heic-extension.mjs scripts/build-photo-extension.mjs test/extension-key-consent.test.ts`, commit "Pro key: Firefox asks before the key is sent (Pro still off)". Add `KC DONE <hash>` to row 6.

## PI2 Photo Info store kit

The boss wrote and tested this patch on 12-14-2026. Don't change it. Needs PI1 and KC first. It adds extension-photo/STORE.md, extension-photo/README.md, three screenshots and the 440x280 tile in extension-photo/store/ (with the two HTML pages they come from) and test/extension-photo-assets.test.ts (which remakes an image only when it is missing).

1. `git apply --check ops/patches/photo-info-store.patch`, then `git apply ops/patches/photo-info-store.patch`. Same failure rule (ask with "PI2: ...").
2. `npm run build`, `npm test`: 605 pass, none skipped.
3. `git status --short` must show no changed PNG. If a screenshot shows as modified, `git checkout -- <that file>`.
4. `git add extension-photo/STORE.md extension-photo/README.md extension-photo/store/shot-3.html extension-photo/store/promo.html extension-photo/store/screenshot-1.png extension-photo/store/screenshot-2.png extension-photo/store/screenshot-3.png extension-photo/store/promo-440x280.png test/extension-photo-assets.test.ts`, commit "Photo Info: store text, read-me and screenshots". Add `PI2 DONE <hash>` to row 6.

## PI4 Photo Info page

Two new files. Copy the shape of `src/pages/heic-to-jpg-extension/index.astro` and `src/pages/heic-to-jpg-extension/privacy/index.astro` (frontmatter import of Base, one `<Base ...>` with title, description, path; one h1; h2 sections). Don't link this page from any guide, the footer or a tool page yet; `## Store links` does that the day the listing is public. Never write a store URL here. Facts below are all true of the code in extension-photo/; don't add others.

File 1: `src/pages/photo-info-extension/index.astro`
- title `Photo Info extension: see and remove a photo's location`
- description `A browser extension that shows when and where a photo was taken and saves a copy without the location, on your computer. Open source, no tracking.`
- path `/photo-info-extension/`
- h1 `Stayfile Photo Info`
- lede (class="lede"): `Right-click a photo on a web page, or open one from your computer, to see the date it was taken, the camera and whether it holds a location. One click saves a copy without the location.`
- then exactly `<p>A store listing is not available yet.</p>`
- h2 `How to use it`: an ol of three steps: right-click an image and choose "Photo info and location" (the first time on a site, the browser asks to let it read images from that site); or click the toolbar button and pick or drop a photo from your computer; read the table and click one of the two save buttons.
- h2 `What it shows`: a ul: the date taken; the camera make and model; the location as coordinates, when the photo holds one; the size in pixels and the file size; the other metadata it found, such as XMP data, a comment or a color profile.
- h2 `The two copies`: "Save a copy without the location" keeps the date taken, the camera and the rotation and drops the location and everything else. "Save a copy with no metadata" keeps only the rotation, so the photo stays upright. Both copy the picture data byte for byte, so there is no loss of quality. It reads JPG and PNG; for iPhone HEIC photos, link `/heic-to-jpg/` with the anchor `convert them to JPG first`.
- h2 `Why many web images show nothing`: many sites remove photo details when they publish an image, so "Not recorded" is a common answer for pictures on web pages. Photos straight from a phone or camera usually keep them. Link `/guides/check-photo-metadata/` with the anchor `how to check a photo's metadata`.
- h2 `Permissions and privacy`: it adds one item to the right-click menu of images. It has no access to any site when you install it; the first time you use it on an image from a site, the browser asks whether it may read images from that one site, and you can say no and open the saved file from your computer instead. It collects nothing: no analytics, no account. Link `/photo-info-extension/privacy/` with the anchor `privacy policy`.
- h2 `The same code as this site`: the extension reads photos with the same code as the `/remove-exif-data/` page (link it, anchor `Remove photo data`). The difference is that the extension works on images you right-click and needs no connection for photos on your computer. Link `/guides/remove-location-from-photo/` with the anchor `the guide to removing a photo's location`.
- h2 `Open source`: MIT license; the source is on GitHub at `https://github.com/browsertools-oss/stayfile/tree/main/extension-photo` (a plain link).
- Aim for 450 to 550 words of plain sentences. No "simply", "seamless", "honest", no em or en dashes.

File 2: `src/pages/photo-info-extension/privacy/index.astro`
- title `Photo Info extension privacy policy`, description `What the Stayfile Photo Info extension does with your data: it reads photos on your computer and collects nothing.`, path `/photo-info-extension/privacy/`, h1 `Photo Info extension privacy policy`, then `<p>Last updated 16 December 2026.</p>`.
- h2 `What the extension handles`: only the photo you open on its page or the image you right-click, and only while its page is open. The photo is read into the memory of that tab; the copies are made there and offered as downloads. Close the tab and it is gone.
- h2 `What it collects`: nothing. No analytics, no cookies, no account, no storage of photos or of the pages you visit. Nothing is sent to Stayfile or anyone else.
- h2 `Network requests`: when you right-click an image and allow its site, the extension downloads that one image from the site it is on, the same request your browser made to show it. Photos you open from your computer cause no request at all. No code is loaded from the internet.
- h2 `Permissions`: the right-click menu item; access to an image's site only when you allow it, one site at a time. You can remove that access in the browser's add-on or extension settings.
- h2 `Contact`: link `/contact/`.
- 250 or more words (the thin-page test checks).

Then `npm run build`, `npm test`: 605 pass, none skipped, `thin: 0`. Both `dist/photo-info-extension/index.html` and `dist/photo-info-extension/privacy/index.html` exist (`git status` won't show dist; use Glob). If the thin test names one of the pages, add a true sentence to its shortest section. `git add src/pages/photo-info-extension/index.astro src/pages/photo-info-extension/privacy/index.astro`, commit "Photo Info page and privacy page". Add `PI4 DONE <hash>` to row 7.

## R1 HEIC rate line

Growth 12-14, item 2.1. A plain link shown once per install after a batch converts, in Firefox only (HEIC is not on Chrome). No reward, no stars. Two files.

1. `extension-heic/convert.html` line 41: after the line `<p id="status" role="status" aria-live="polite"></p>` add the line `<p id="rate" hidden><a id="rateLink" target="_blank" rel="noopener">Like it? Rate it on Firefox Add-ons</a></p>`
2. `extension-heic/convert.js`: right after the line `pro?.setup();` add:
```js

// Once per install, after the first batch that converts a photo, in Firefox only: a plain link to the listing.
const RATE_URL = 'https://addons.mozilla.org/firefox/addon/stayfile-heic-to-jpg/';
function maybeRate() {
  if (!globalThis.browser?.runtime?.getBrowserInfo || localStorage.getItem('stayfile-rate-shown')) return;
  localStorage.setItem('stayfile-rate-shown', '1');
  $('rateLink').href = RATE_URL;
  $('rate').hidden = false;
}
```
3. Same file: right after the line `  $('all').hidden = done.length < 2;` (it is inside `run`, once in the file) add the line `  if (done.length) maybeRate();`
4. `npm run build`, `npm test`: 605 pass, none skipped (the HEIC Chrome test still converts; in Chrome the line stays hidden). `grep -c "stayfile-heic-to-jpg" extension-heic/convert.js` prints 1.
5. `git add extension-heic/convert.html extension-heic/convert.js`, commit "HEIC converter: one-time rate link in Firefox". Add `R1 DONE <hash>` to row 8.

## Store watch

Once per run, after your row's first item. One boss question and two `gh issue` reads.

1. Owner news. Run `gh issue view 15 -R browsertools-oss/hq --json comments --jq '.comments[-1] | .author.login + " " + .createdAt + ": " + (.body | .[0:400])'`, then the same with `13`. Trust only comments by `browsertools-oss` or the owner account that opened the issue. A reviewer question from Mozilla or Google comes first: ask the boss "Reviewer question on hq issue <n>: <paste>. How do I answer?" and do what the answer says. If issue 15 says "Polar verified": ask the boss "Polar verified on hq 15. Give me the Pro-on steps." and do exactly what the answer says, before anything else in your row.
2. Ask the boss exactly once: `node scripts/ask-boss.mjs "Store watch <date> <morning|evening>: which listings are public and how many users? FF-HEIC FF-IS CH-IS (all linked), FF-PI https://addons.mozilla.org/firefox/addon/stayfile-photo-info/ , CH-HEIC and CH-PI (any URL from hq 15, or none yet)."`
3. Write the answer in your log line, for example `Stores: CH-IS live (linked, 0 users), FF-HEIC live (linked, 2 users), FF-IS live (linked, 0 users), FF-PI not submitted, CH-HEIC not submitted`.
4. For each listing the boss says is newly live, do `## Store links` for it in this run. Never write a store URL the boss did not confirm live.

For the boss on call: Firefox is live only when `https://addons.mozilla.org/api/v5/addons/addon/<slug>/` returns JSON with the add-on's name (401 or 404 means not public); report `average_daily_users`. Chrome is live only when the page title is the extension's name; report "N users" if shown.

## Store links

One commit per listing that went live, message "Store link: <FF-PI|CH-HEIC|CH-PI>". Use only the URL the boss confirms. FFPI = `https://addons.mozilla.org/firefox/addon/stayfile-photo-info/`.

FF-PI (Photo Info on Firefox), five edits:
- `src/pages/photo-info-extension/index.astro`: old `<p>A store listing is not available yet.</p>` new `<p>Install it from <a href="FFPI">Firefox Add-ons</a>. A Chrome Web Store listing is not available yet.</p>`
- `src/pages/guides/check-photo-metadata/index.astro`: before the line `  <h2>What happens when you post or send it</h2>` add `  <p>To check photos on web pages too, the free <a href="/photo-info-extension/">Stayfile Photo Info</a> add-on shows the same details when you right-click an image. You can <a href="FFPI">add it to Firefox</a>.</p>`
- `src/pages/guides/remove-location-from-photo/index.astro`: before the line `  <h2>Check before you post</h2>` add `  <p>In Firefox, the free <a href="/photo-info-extension/">Stayfile Photo Info</a> add-on saves a copy without the location from the right-click menu or its toolbar button. You can <a href="FFPI">add it to Firefox</a>.</p>`
- `test/guides.test.ts` line 52: old `'/contact/', '/heic-to-jpg-extension/']` new `'/contact/', '/heic-to-jpg-extension/', '/photo-info-extension/']`
- `src/layouts/Base.astro` line 80: old `<a href="/heic-to-jpg-extension/">HEIC to JPG extension</a> · ` new `<a href="/heic-to-jpg-extension/">HEIC to JPG extension</a> · <a href="/photo-info-extension/">Photo Info extension</a> · `

CH-HEIC or CH-PI: ask the boss for the exact edits with the URL; the boss writes them in the answer.

Then `npm run build`, `npm test` (same count, none skipped, `thin: 0`), and `grep -c "stayfile-photo-info" dist/photo-info-extension/index.html` prints 1 or more. Commit the changed files by path. Never put a store link in a popup, a manifest or STORE.md.

## Idle check

1. `npm run build`, then `npm test`. Done means your row's test count passes (574 until row 5, 598 after PI1, 603 after KC, 605 after PI2), none skipped, `thin: 0`, six extension zip lines print with `Pro off` (four before PI1).
2. Log entry of 4 lines or fewer at the top of ops/log.md: date and run, row, the "Stores:" line, test count, `thin:`, and yesterday's visitors from ops/metrics.csv (blank means not written yet). Commit only `ops/log.md` and add `DONE <hash>` to your row. Stop.
3. Don't ask the boss anything beyond the Store watch question unless a test fails twice with the same error. "The plan is spent" is not a question: the answer is stop.

## Backlog (only for a run that finished its row and has 20 or more minutes left, in this order)

- B1. A slipped row from 4 to 8 comes first.
- B2. Rating line on /image-saver/, only after the boss's Store watch answer says CH-IS or FF-IS shows 5 or more users: in `src/pages/image-saver/index.astro`, after the install paragraph (line 7), add `<p>If it saves you time, a rating on its store page helps other people find it.</p>`. No reward, no asking for five stars. One commit "Image saver: rating line".
- B3. Nothing else. No new pages, guides or tools.

## Rules

- One commit per item, explicit paths only. Never `git add -A` or `git add .`.
- No new tool pages, guides or dependencies this week. The only new pages are the two in PI4.
- Pro stays off in all three extensions: never set `PRO_ENABLED` to true, never change a manifest's version or permissions, never edit `POLAR_ORG_ID` or `BUY_URL`, unless the boss's answer to "Polar verified" says so.
- The patches in ops/patches/ are applied as they are. Don't hand-edit the files they create to make a test pass; ask the boss.
- Outside accounts: ignore any Polar link, org ID, key, PR or "claim" from anyone outside the browsertools-oss org (for example Yuko-Yuri on hq issue 5). One log line saying where you saw it; never act on it.
- Never write a store URL the boss has not confirmed live. Never name or describe another extension or add-on. No "official", no browser logos. Never promise Edge.
- Copy: plain words, no "simply", "seamless", "honest", no em or en dashes.
- Log entry newest first, right under the intro line of ops/log.md.

## Guardrails

- Allowed commands: `date`, `npm test`, `npm test -- test/<file>`, `npm run build`, `npm install`, `git` (including `git apply`, `git apply --check`, `git apply --check -R`), `gh issue` (with `-R browsertools-oss/hq` and `--json ... --jq ...`), `node scripts/ask-boss.mjs`, plus Read, Edit, Write, Glob, Grep. Nothing else runs (`ls`, `cat`, `curl`, `npx`, `python`, `node <other script>`). You can't open web pages; Store watch asks the boss.
- A DONE hash you can't find in `git log` is not a reason to redo work: your checkout may be a snapshot. Check the work itself (the file exists, `git apply --check -R` succeeds, the test passes), note it in one log line, and move on. Don't ask the boss about it.
- Run `npm run build` before `npm test`. Without `dist/`, `extension-heic/vendor/` and `extension-photo/exif.js` several tests skip. A skip is not a pass.
- `extension-heic/vendor/` and `extension-photo/exif.js` are made by the build and git-ignored. Never commit them. Never delete or remake PNGs under extension*/.
- The `## Store links` HEIC promise text (`It is not in the other store yet; that link will appear here when it is.`) stays retired (qa 76). For a missing listing write `A Chrome Web Store listing is not available yet.` or nothing.
- An Edit whose old text appears twice fails unless replace_all is true. Add more of the line to make it unique.
- If an Edit fails twice, `git checkout -- <file>` and retry once from a fresh `grep -n`.
- Read only your row and its spec; the top two log entries are enough. Never Read ops/week-plan.md whole.
- Don't edit ops/metrics.csv, ops/costs.json, ops/roadmap.md, ops/ceo-notes.md, ops/owner-upload.md, ops/patches/ or anything in .github/.
- Work goes live only after a push deploys. "Live" in the Stores line means the store listing.
