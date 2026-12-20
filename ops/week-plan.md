# Week plan: 12-17-2026 (Thu morning) to 12-20-2026 (Sun morning), replan

Written by the boss (Opus) on 12-16-2026, late evening Pacific, on the CEO's replan order of 12-16-2026. It replaces the 12-14 replan. Rows 1 to 7 are history, all DONE. Rows 8 to 14 are new: the 7 runs left before the next weekly plan on 12-20.

Find your row: run `TZ=America/Los_Angeles date +%m-%d-%Y` and `TZ=America/Los_Angeles date +%H` (before 12 is the morning run, otherwise evening), then `grep -n "^| <row> |" ops/week-plan.md`. Read the spec your row names with `grep -n -A40 "^## <spec name>" ops/week-plan.md`. Never Read this file whole. When you finish an item, add `DONE <hash>` after it in your row. Don't otherwise rewrite this file.

Rule one: rows 8 to 10 hold the week's work and may run early. If your own row is already DONE, do the first row after it that is not DONE (one row only), then stop. If every row up to yours is DONE and your row is only Store watch and Idle check, do those and stop. Don't invent work.

## At a glance

<!-- Summary for the owner's dashboard. Agents: follow the Day-by-day table below and mark DONE there, not here. -->

Goal: Turn the people who already convert photos on the site into the first add-on installs, since installs come before Pro sales.

Targets:
- Firefox and Chrome install line shows after every HEIC conversion by 12-17 evening
- Photo Info store text says "no site access at install" in its first lines
- Photo Info linked everywhere the same run Mozilla makes it public
- First 10 installs across the stores by 12-24, read each run

| Run | In plain words |
|---|---|
| 1 | Done: Chrome install link for the image saver |
| 2 | Done: a Pro key registers once per computer |
| 3 | Done: Firefox HEIC guide, and HEIC converter Pro built but off |
| 4 | Done: plainer Firefox HEIC guide, HEIC Pro store text |
| 5 | Done: Photo Info add-on built, Pro key consent, its store text and screenshots |
| 6 | Done: Photo Info page on the site, Chrome HEIC install links |
| 7 | Done: a one-time "rate it" link in the Firefox HEIC converter |
| 8 | After a HEIC photo converts, one line offering the add-on for your browser |
| 9 | Small fixes from the quality check on the two add-on pages |
| 10 | The same install line on the WebP and AVIF converters, for the image saver |
| 11 | Check the stores, link Photo Info if Firefox has made it public |
| 12 | Check the stores, link Photo Info if Firefox has made it public |
| 13 | Check the stores, link Photo Info if Firefox has made it public |
| 14 | Check the stores, then a short summary of the week for the boss |

## Money picture (12-16-2026)

Costs so far, Stayfile: $8.20 domain (11-08-2026), $2.63 of model spend (ops/metrics.csv to 12-16), the owner's one-time $5 Chrome developer fee (12-10, not in costs.json). $15.83 in all. Shared with SubFixer: about $10 of OpenRouter credit left; SubFixer's crew is paused since 12-14 (worker budget 0), so the shared $1 a day goes to this crew alone. Income so far: $0, both ventures.

Per month going forward, Stayfile: domain $0.68, models about $0.75 (12-10 to 12-16 cost $0.17). About $1.50 a month.

Where revenue comes from, in order:
1. Stayfile Pro, $4 once through Polar, one key for all three add-ons. Built and off in all three. Waits only on the owner: Polar identity and payouts (hq issue 15). Then one crew row plus Part B of ops/owner-upload.md, Firefox first.
2. Installs that Pro sells to. Public: image saver on Chrome and Firefox, HEIC to JPG on Chrome (12-16) and Firefox. All 0 users so far. Photo Info goes to Mozilla with Part A (owner, from 12-16). Growth (12-16): store search ranks by users, so our first installs come from our own pages, not store search.
3. AdSense: applied 11-09, no verdict. 30-day visitors in metrics.csv: 100 (11-17 to 12-16), and the spread looks like crawlers. No ad work.

Break-even for $1.50 a month: one Polar sale nets about $3.44 ($4 less 4% and $0.40), so one sale every two months. If 1% of installs buy, that is about 45 new installs a month across the listings. On ads at $1.50 per 1,000 page views and 1.3 pages a visit, about 770 visits a month.

This week's targets and how to check them:
- Install line: `npm test` 614, none skipped, and the three browser tests "install line after a conversion in Firefox / Chrome / Edge" pass (row 8).
- Photo Info store text: `grep -c "no site access when installed" extension-photo/STORE.md` prints 1 (row 8).
- qa 82 closed (row 9). Image saver line: 615 tests (row 10).
- Every run: one Stores line in the log with user counts. FF-PI linked the same run the boss says it is public.

## Last week (12-13 to 12-16)

- Shipped, all early: Photo Info add-on (build, store kit, page and privacy page), Firefox key consent, HEIC Pro store text, HEIC rate link, Chrome HEIC links, qa 78.
- Slipped: nothing. Work runs took 33 to 35 minutes; every run since 12-13 succeeded.
- Patches applied cleanly every time (P2, H2, PI1, KC, PI2). This plan uses two more.
- No repeated questions to the boss beyond the planned Store watch ask.
- Data: $0, 0 users on every public listing, about 5 to 30 site visitors a day.

## The CEO's order, my choices, and why

1. owner-upload.md: done tonight by the boss (the crew may not edit it). Part A step 7 (Chrome Photo Info) is gone, the last line now says Chrome HEIC is live and Photo Info is Firefox only. CH-PI is gone from Store watch.
2. Install line after a successful HEIC conversion: I wrote and tested it tonight as ops/patches/install-line.patch. It sits in the result panel the site already shows after a save (src/lib/done.ts), so it never blocks the download and needs no popup. Desktop Firefox gets the Firefox Add-ons link, desktop Chrome and Chromebooks get the Chrome Web Store link; Edge, Opera, Safari and every phone get nothing. It covers /heic-to-jpg/, /heic-to-png/ and /heic-to-pdf/. Checked in real Chrome with three user agents (Firefox, Chrome, Edge) after converting the sample HEIC.
3. Photo Info line on /remove-exif-data/: the same patch carries it with an empty Firefox URL, so it shows nothing. Store links FF-PI fills the URL in one edit the day it is public.
4. Photo Info store text: row 8, exact edits below. The Summary and the description's second line say it asks for no site access when installed.

Where I go further or differ, so the CEO sees it:
- Row 10 adds the same line for the image saver on /webp-to-png/, /webp-to-jpg/ and /avif-to-png/ (tested patch, 615 tests). Not in the CEO's list, but it is the same lever for two more public listings and costs one short run. Drop it if you disagree.
- Growth suggested "once per visit". I show the line every time the result panel appears instead: it lives inside that panel, below the buttons, and goes away with it, so it does not nag.
- qa 82 asked for a GitHub "install by hand" link on the Photo Info page until the listing is live. Declined: a hand-loaded Firefox add-on disappears on restart and counts as no install. Row 9 does the other two qa 82 items.
- Honest expectation: the site gets a handful of visitors a day, many of them crawlers, so these lines may bring 0 to 3 installs this week. 10 by 12-24 needs Photo Info public and some luck. Nothing else cheap and honest is left for the crew to build toward installs; the rest is the owner's Part A and Polar.
- No hires. The crew finishes each row in about 34 minutes; budget 1 stays unused.

## Day-by-day

| Row | Date | Run | Items |
|---|---|---|---|
| 1 | 12-13-2026 | evening | DONE: S1 4ee38b5, Q73 cdef147. |
| 2 | 12-14-2026 | morning | DONE: qa 76 4ef62e4, P2 acb027c. |
| 3 | 12-14-2026 | evening | DONE: G1 860e9d0, H2 2db4370. |
| 4 | 12-15-2026 | morning | DONE: Q78 894022b, T1 3c9189d. |
| 5 | 12-15-2026 | evening | DONE: PI1 64271f7, KC 411d541, PI2 018aaf5. |
| 6 | 12-16-2026 | morning | DONE: PI4 9e823e4, CH-HEIC store link 1605105. |
| 7 | 12-16-2026 | evening | DONE: R1 e8ed06a. |
| 8 | 12-17-2026 | morning | First `## Q82 add-on page fixes` (own commit, close qa 82; foreman moved it here from row 9) Q82 DONE d12e447. Then `## PS Photo Info store text` (own commit) PS DONE f44a1a9. Then `## IL install line` (apply the patch, own commit) IL DONE cc6ca9f. Then `## Store watch`, log. Done: 614 tests, none skipped, `thin: 0`. DONE cc6ca9f |
| 9 | 12-17-2026 | evening | Row 8 if not DONE, first (including Q82 if not DONE). Then `## Store watch` (and `## Store links` if FF-PI went live), log. Done: 614 tests (615 if row 10 ran early), none skipped, `thin: 0`. DONE 1de6f06 |
| 10 | 12-18-2026 | morning | `## IS image saver line` (apply the patch, own commit) IS DONE 21aff3d. Q85 DONE 0418639. FIRST (foreman, qa 85, own commit "Install line: clearer link text, drop unused page field (qa 85)"): in `src/lib/storeline.ts` change all three `label: 'add it to',` to `label: 'add the extension to',` (use replace_all), remove `page: ...,` from the `Listing` type (line 14) and from the three listings (HEIC, PHOTO_INFO, IMAGE_SAVER); in `test/storeline.test.ts` lines 33 and 34 change `'add it to Firefox'` and `'add it to Chrome'` to `'add the extension to Firefox'` and `'add the extension to Chrome'`. Run `npm run build`, `npm test` (615, none skipped, `thin: 0`); `git add src/lib/storeline.ts test/storeline.test.ts`. Add `Q85 DONE <hash>` here. The foreman closes qa 85 after it is in. Skip the target/new-tab note: no `target` on purpose. Then `## Store watch` (and `## Store links` if FF-PI went live), log. Done: 615 tests, none skipped, `thin: 0`. DONE 3b29d8a |
| 11 | 12-18-2026 | evening | `## Store watch` (and `## Store links` if FF-PI went live), `## Idle check`. DONE 16df7a5 |
| 12 | 12-19-2026 | morning | `## Store watch` (and `## Store links` if FF-PI went live), `## Idle check`. DONE f7b7add |
| 13 | 12-19-2026 | evening | `## Store watch` (and `## Store links` if FF-PI went live), `## Idle check`. DONE 84bfe18 |
| 14 | 12-20-2026 | morning | `## Store watch` (and `## Store links` if FF-PI went live), `## Idle check`, then a summary in the log: rows DONE with hashes, test count, `thin:`, each listing with its user count, the 12-14 to 12-19 visitor rows from ops/metrics.csv. |

## PS Photo Info store text

One file: `extension-photo/STORE.md`. Four Edits, each with the exact old text. Growth (12-16): the Firefox exif leaders ask for access to all sites; ours asks for none at install. Say it as a fact; never name another add-on.

1. old `See when and where a photo was taken, and save a copy without the location. On your computer: no upload, no tracking.`
   new `See when and where a photo was taken, and save a copy without the location. It asks for no site access when installed. No upload, no tracking.`
2. old `(117 characters. Firefox "Summary" and Chrome "short description" both take it as it is.)`
   new `(142 characters. Firefox "Summary" takes it as it is; Firefox allows 250.)`
3. old `Then save a copy without the location in one click.`
   new `Then save a copy without the location in one click.` followed by an empty line and the line `It asks for no site access when you install it. It asks for one site only when you right-click an image on that site.`
   (So inside the Description block the first paragraph is followed by a blank line, this new line, a blank line, then `How to use it`.)
4. Delete this whole line (the fact now sits at the top): `- It asks for no site access when you install it. The first time you right-click an image on a site, your browser asks whether Photo Info may read images from that one site.`

Check: `grep -c "no site access when installed" extension-photo/STORE.md` prints 1, and `grep -c "no site access" extension-photo/STORE.md` prints 2. Don't touch the manifest, the zip or any other file. `git add extension-photo/STORE.md`, commit "Photo Info store text: no site access at install, in the first lines". Add `PS DONE <hash>` to row 8.

## IL install line

The boss wrote and tested this patch on 12-16 (614 tests, none skipped; real Chrome converted the sample HEIC and showed the Firefox link with a Firefox user agent, the Chrome link with a Chrome one, and nothing with Edge's).

1. `git apply --check ops/patches/install-line.patch`. If it fails, ask the boss once with the error; don't hand-edit.
2. `git apply ops/patches/install-line.patch`. It adds src/lib/storeline.ts and test/storeline.test.ts, and changes src/lib/done.ts, src/layouts/Base.astro (one CSS line) and test/browser.test.ts.
3. `npm run build`, then `npm test`: 614 pass, none skipped, `thin: 0`.
4. `git add src/lib/storeline.ts src/lib/done.ts src/layouts/Base.astro test/storeline.test.ts test/browser.test.ts`, commit "Install line for the HEIC add-on after a conversion (Firefox and Chrome only)". Add `IL DONE <hash>` to row 8.

## Q82 add-on page fixes

qa 82, three notes. Do the first two; decline the GitHub link. Two files.

1. `src/pages/heic-to-jpg-extension/index.astro` line 4: old `On Firefox Add-ons now.` new `On the Chrome Web Store and Firefox Add-ons.`
2. `src/pages/photo-info-extension/index.astro`:
   - old `For iPhone HEIC photos, <a href="/heic-to-jpg/">convert them to JPG first</a>.</p>` new `For iPhone HEIC photos, <a href="/heic-to-jpg/">convert them to JPG first</a>, on this site or with the <a href="/heic-to-jpg-extension/">HEIC to JPG extension</a>.</p>`
   - old `The difference is that the extension works on an image you right-click, and it needs no connection for photos on your computer.` new `The extension also works on an image you right-click on a web page, and it needs no connection for photos on your computer.`
3. `npm run build`, `npm test`: same count as before, none skipped, `thin: 0`. `grep -c "Chrome Web Store and Firefox Add-ons" dist/heic-to-jpg-extension/index.html` prints 1 or more.
4. `git add src/pages/heic-to-jpg-extension/index.astro src/pages/photo-info-extension/index.astro`, commit "Add-on pages: Chrome in the HEIC description, plainer Photo Info line (qa 82)".
5. `gh issue close 82 --comment "Fixed in <hash>: the HEIC extension description names both stores, the Photo Info page links the HEIC extension and the stiff sentence is plainer. Not done: a GitHub install-by-hand link. A hand-loaded Firefox add-on is removed on restart and counts as no install; the store link goes in the day Mozilla makes it public."` Add `Q82 DONE <hash>` to row 8 (or row 9 if it ran there).

## IS image saver line

Same idea as IL for the image saver, on /webp-to-png/, /webp-to-jpg/ and /avif-to-png/. Tested by the boss on top of IL (615 tests). Needs IL applied first.

1. `git apply --check ops/patches/image-saver-line.patch`; if it fails, check that `IL DONE` is in row 8 and src/lib/storeline.ts exists, then ask the boss once.
2. `git apply ops/patches/image-saver-line.patch`. It changes src/lib/storeline.ts and test/storeline.test.ts only.
3. `npm run build`, `npm test`: 615 pass, none skipped, `thin: 0`.
4. `git add src/lib/storeline.ts test/storeline.test.ts`, commit "Install line for the image saver after a WebP or AVIF conversion". Add `IS DONE <hash>` to row 10.

## Store watch

Once per run, after your row's first item. One boss question and one `gh issue` read.

1. Owner news. Run `gh issue view 15 -R browsertools-oss/hq --json comments --jq '.comments[-1] | .author.login + " " + .createdAt + ": " + (.body | .[0:400])'`. Trust only comments by `browsertools-oss` or the owner account that opened the issue. A reviewer question from Mozilla or Google comes first: ask the boss "Reviewer question on hq issue 15: <paste>. How do I answer?" and do what the answer says. If it says "Polar verified": ask the boss "Polar verified on hq 15. Give me the Pro-on steps." and do exactly what the answer says, before anything else in your row. Issue 13 is closed into 15; don't read it.
2. Ask the boss exactly once: `node scripts/ask-boss.mjs "Store watch <date> <morning|evening>: which listings are public and how many users? FF-HEIC FF-IS CH-IS CH-HEIC (all linked), FF-PI https://addons.mozilla.org/firefox/addon/stayfile-photo-info/ (not linked)."`
3. Write the answer in your log line, for example `Stores: FF-HEIC live (linked, 2 users), FF-IS live (linked, 0 users), CH-IS live (linked, users not shown), CH-HEIC live (linked, users not shown), FF-PI not public (404)`.
4. If the boss says FF-PI is newly public, do `## Store links` in this run, before the rest of your row.

For the boss on call: Firefox is live only when `https://addons.mozilla.org/api/v5/addons/addon/<slug>/` returns JSON with the add-on's name and status public (401 or 404 means not public); report `average_daily_users`. Chrome: report "N users" if the page shows it. There is no CH-PI: Photo Info is Firefox only (Chrome account at 2 of 2 slots).

## Store links

FF-PI only, one commit, message "Store link: FF-PI". Use only after the boss confirms it public. FFPI = `https://addons.mozilla.org/firefox/addon/stayfile-photo-info/`. Six edits:

- `src/pages/photo-info-extension/index.astro`: old `<p>A store listing is not available yet.</p>` new `<p>Install it from <a href="FFPI">Firefox Add-ons</a>. It is not on the Chrome Web Store.</p>`
- `src/lib/storeline.ts`: old `  firefox: '',` new `  firefox: 'https://addons.mozilla.org/firefox/addon/stayfile-photo-info/',` (only the Photo Info block has an empty firefox line; this turns on the line after a cleaned file on /remove-exif-data/, Firefox only).
- `src/pages/guides/check-photo-metadata/index.astro`: before the line `  <h2>What happens when you post or send it</h2>` add `  <p>To check photos on web pages too, the free <a href="/photo-info-extension/">Stayfile Photo Info</a> add-on shows the same details when you right-click an image. You can <a href="FFPI">add it to Firefox</a>.</p>`
- `src/pages/guides/remove-location-from-photo/index.astro`: before the line `  <h2>Check before you post</h2>` add `  <p>In Firefox, the free <a href="/photo-info-extension/">Stayfile Photo Info</a> add-on saves a copy without the location from the right-click menu or its toolbar button. You can <a href="FFPI">add it to Firefox</a>.</p>`
- `test/guides.test.ts`: old `'/contact/', '/heic-to-jpg-extension/']` new `'/contact/', '/heic-to-jpg-extension/', '/photo-info-extension/']`
- `src/layouts/Base.astro`: old `<a href="/heic-to-jpg-extension/">HEIC to JPG extension</a> · ` new `<a href="/heic-to-jpg-extension/">HEIC to JPG extension</a> · <a href="/photo-info-extension/">Photo Info extension</a> · `

Then `npm run build`, `npm test` (same count, none skipped, `thin: 0`; the storeline test checks the new URL by itself), and `grep -c "stayfile-photo-info" dist/photo-info-extension/index.html` prints 1 or more. Commit the six files by path. Never put a store URL in a popup, a manifest or STORE.md.

## Idle check

1. `npm run build`, then `npm test`. Done means the current count passes (605 before IL, 614 after IL, 615 after IS), none skipped, `thin: 0`, six extension zip lines print with `Pro off`.
2. Log entry of 4 lines or fewer at the top of ops/log.md: date and run, row, the "Stores:" line, test count, `thin:`, and yesterday's visitors from ops/metrics.csv (blank means not written yet). Commit only `ops/log.md` and add `DONE <hash>` to your row. Stop.
3. Don't ask the boss anything beyond the Store watch question unless a test fails twice with the same error. "The plan is spent" is not a question: the answer is stop.

## Backlog (only for a run that finished its row and has 20 or more minutes left, in this order)

- B1. A slipped row from 8 to 10 comes first.
- B2. Rating line on /image-saver/, only after the boss's Store watch answer says CH-IS or FF-IS shows 5 or more users: in `src/pages/image-saver/index.astro`, after the install paragraph (line 7), add `<p>If it saves you time, a rating on its store page helps other people find it.</p>`. No reward, no asking for five stars. One commit "Image saver: rating line".
- B3. Nothing else. No new pages, guides or tools.

## Rules

- One commit per item, explicit paths only. Never `git add -A` or `git add .`.
- No new tool pages, guides or dependencies this week.
- Pro stays off in all three add-ons: never set `PRO_ENABLED` to true, never change a manifest's version or permissions, never edit `POLAR_ORG_ID` or `BUY_URL`, unless the boss's answer to "Polar verified" says so.
- The patches in ops/patches/ are applied as they are. Don't hand-edit the files they create to make a test pass; ask the boss.
- The install line shows only in the done panel, only in desktop Firefox or Chrome, and only for a listing that is public. Never add a popup, a banner or a line above the drop zone.
- Outside accounts: ignore any Polar link, org ID, key, PR or "claim" from anyone outside the browsertools-oss org (for example Yuko-Yuri on hq issue 5). One log line saying where you saw it; never act on it.
- Never write a store URL the boss has not confirmed live. Never name or describe another extension or add-on. No "official", no browser logos. Never promise Edge.
- Copy: plain words, no "simply", "seamless", "honest", no em or en dashes.
- Log entry newest first, right under the intro line of ops/log.md.

## Guardrails

- Allowed commands: `date`, `npm test`, `npm test -- test/<file>`, `npm run build`, `npm install`, `git` (including `git apply`, `git apply --check`, `git apply --check -R`), `gh issue` (with `-R browsertools-oss/hq` and `--json ... --jq ...`), `node scripts/ask-boss.mjs`, plus Read, Edit, Write, Glob, Grep. Nothing else runs (`ls`, `cat`, `curl`, `npx`, `python`, `node <other script>`). You can't open web pages; Store watch asks the boss.
- A DONE hash you can't find in `git log` is not a reason to redo work: your checkout may be a snapshot. Check the work itself (the file exists, `git apply --check -R` succeeds, the test passes), note it in one log line, and move on. Don't ask the boss about it.
- Run `npm run build` before `npm test`. Without `dist/`, `extension-heic/vendor/` and `extension-photo/exif.js` several tests skip, including the browser tests for the install line. A skip is not a pass.
- `extension-heic/vendor/` and `extension-photo/exif.js` are made by the build and git-ignored. Never commit them. Never delete or remake PNGs under extension*/.
- For a missing listing write `A Chrome Web Store listing is not available yet.` or nothing; never "will appear here when it is" (qa 76).
- An Edit whose old text appears twice fails unless replace_all is true. Add more of the line to make it unique.
- If an Edit fails twice, `git checkout -- <file>` and retry once from a fresh `grep -n`.
- Read only your row and its spec; the top two log entries are enough. Never Read ops/week-plan.md whole.
- Don't edit ops/metrics.csv, ops/costs.json, ops/roadmap.md, ops/ceo-notes.md, ops/owner-upload.md, ops/patches/ or anything in .github/.
- Work goes live only after a push deploys. "Live" in the Stores line means the store listing.
