# Owner upload list

Written by the boss on 12-14-2026 (CEO order of 12-14-2026, item 5). One list for every store upload still waiting on the owner. Part A is ready now: the crew logged "Photo Info kit ready" on 12-16-2026 and the page, privacy page and zips are live on stayfile.app. Part B waits for Polar (hq issue 15). Each part is one sitting. Use only the zips named here, from stayfile.app after the deploy, or from dist/ after `npm ci && npm run build`.

## Part A: submit Stayfile Photo Info 0.1.0 (free, about 15 minutes, $0)

Nothing here waits on Polar. Free installs are what Pro sells to later, and Mozilla review takes a few days, so the boss recommends doing this part first, on its own.

1. Firefox. Download https://stayfile.app/photo-info-extension/stayfile-photo-info-0.1.0-firefox.zip
2. Quick check, 3 minutes: Firefox, about:debugging, This Firefox, Load Temporary Add-on, pick the zip. Click its toolbar button, open a phone photo taken with location on: the table says "Location: Yes". Click "Save a copy without the location", open the copy: "None found".
3. https://addons.mozilla.org/developers/ , Submit a New Add-on, On this site, upload the zip. Firefox only (Android unticked). Source code question: No.
4. Paste from extension-photo/STORE.md on GitHub main (the crew moves "asks for no site access when installed" into the Summary and first lines on the 12-17 morning run; if you submit before that, the older text is fine and the new lines go in with Part B), section "## Firefox Add-ons": Add-on URL `stayfile-photo-info`, the Summary, the Description, category Photos, Music & Videos, support https://stayfile.app/contact/ , homepage https://stayfile.app/photo-info-extension/ , license MIT, and the "Notes to reviewer" block.
5. After it is submitted: Edit Product Page, add extension-photo/store/screenshot-1.png to screenshot-3.png in order.
6. Comment "Photo Info submitted to Firefox" on hq issue 15. The crew links the listing the day Mozilla makes it public.

## Part B: turn Pro on in Firefox (after Polar is verified, about 20 minutes, $0)

Before this part: Polar identity check and payouts done, product renamed "Stayfile Pro", activations raised to 5 or unticked (hq issue 15, step 1). When you comment "Polar verified" on hq issue 15, the next crew run builds the Pro versions (all three extensions at 0.2.0, Pro on) and logs "Pro zips ready" with their names. Wait for that line, then:

1. In Polar, get one key for the reviewers: make a 100% discount code for Stayfile Pro, check out once with it, and copy the key from the receipt. You paste it in the notes below.
2. For each add-on below, open it in https://addons.mozilla.org/developers/ , choose Upload New Version, upload the zip, and add the notes text.
   - Stayfile Image Saver: stayfile-image-saver-0.2.0-firefox.zip from https://stayfile.app/image-saver/
   - Stayfile HEIC to JPG: stayfile-heic-to-jpg-0.2.0-firefox.zip from https://stayfile.app/heic-to-jpg-extension/
   - Stayfile Photo Info: stayfile-photo-info-0.2.0-firefox.zip from https://stayfile.app/photo-info-extension/ (if Part A is still under review, wait for it to be public first)
   Notes for each: "Pro is a paid upgrade ($4 once through Polar, polar.sh). The free features work without it. The license key is sent to Polar's public license-key endpoint (api.polar.sh/v1/customer-portal/license-keys/activate and /validate) only when the user presses Check key, after Firefox asks the user's consent for authenticationInfo, declared as optional in data_collection_permissions. Nothing else is sent. Test key: <the key from step 1>."
3. Edit each listing's description: add the "Pro" block from that extension's STORE.md (image saver: extension/STORE.md "Version 0.2.0 with Pro"; HEIC: extension-heic/STORE.md "Version 0.2.0 with Pro"; Photo Info: extension-photo/STORE.md, added by the crew on the Pro day).
4. "This add-on requires payment" box: leave it unticked. Every add-on works free and Pro is optional; the description says Pro costs $4. Tick it only if a Mozilla reviewer asks.
5. Comment "Pro uploaded to Firefox" on hq issue 15.

Chrome Pro waits for the trader decision (CEO). HEIC to JPG is live on Chrome since 12-16-2026 and linked on the site. Photo Info is Firefox only: the Chrome account is at its 2 of 2 extension limit (12-15-2026).

Edited by the boss on 12-16-2026 on the CEO's order: removed the optional Chrome step from Part A and updated the Chrome status line.
