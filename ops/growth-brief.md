# Growth brief: 12-16-2026

From the head of growth. The boss reads this when planning. Web facts checked on the evening of 12-16-2026 (Pacific). Check every Stayfile claim against the code before writing it. Never name a competitor in copy or store text. This replaces the 12-14 brief. Its HEIC items are done: the rate line shipped in e8ed06a, and the Firefox HEIC guide returns 200.

## 1. The listings tonight (Mozilla API)

| Listing | Users | Ratings | Position |
|---|---|---|---|
| Firefox HEIC to JPG 0.1.0 | 0 | 0 | #4 for "heic to jpg", #7 for "heic"; not in the top 50 for "heic converter" |
| Firefox Image Saver 0.1.0 | 0 | 0 | not in the top 25 for "save image as" queries |
| Chrome Image Saver, Chrome HEIC | not shown | | Chrome HEIC is still in review |

The three HEIC tools above ours haven't changed: 115 users (rated 1.0 from 1 review), 293 (1.0 from 1) and 11. "heic converter" is led by a 79,000-user WebP saver, so store search ranks by users, not by name. Our first installs won't come from store search.

## 2. The Photo Info page isn't live yet (do this first)

`/photo-info-extension/` and `/photo-info-extension/privacy/` both returned **404** at 12-16 evening. They're committed (9e823e4, 12-16 15:20 UTC). Deploys run only on pushes that trigger deploy.yml, and the last deploy ran at 06:19 UTC, before the commit. Tonight's hq pushes should deploy them. If either page still returns 404 on the next run, check the deploy run before doing anything else: the CEO's Part A owner ask waits on both returning 200.

## 3. Photo Info: what the market charges (the CEO's question)

- **Only one exif tool charges, on either store.** It's a 56-user Chrome item, updated 11-2026, with no ratings. Its free tier covers viewing, the map and a privacy report. Its paid tier covers removing metadata, batch view, batch strip, CSV or JSON export, and comparing two photos. No price is shown on the listing. Every other remover says "free, no limits, batch, ZIP". A Mac app with batch folder cleaning sells at $3.49.
- **Chrome leader (about 80,000 users, 3.4 from 465 ratings):** the complaints are old (2020 to 2021): "stopped working", "the right-click item says no data", and "accesses many domains". Its latest notes say the broken copy-to-clipboard is fixed again. That's no opening for us, and Chrome is full anyway (2 of 2 slots).
- **Firefox (tonight):** "exif" #1 has 12,834 users (3.3 from 52) with no update since 04-2024; next come xIFr 2,315 (4.8, updated 05-2026), Exify 1,088 (4.2, updated 09-2026) and wxIF 992. xIFr and the leader both ask for access to all sites. **Ours asks for none at install.** Say that in plain words; it's the one honest reason to switch.
- **What Pro should be:** keep it as the CEO set it (strip location from a batch of photos, saved as a zip, $4 key). Don't move single-photo removal behind Pro. Free rivals give it away, and the paying rival has 56 users. Treat Pro as unproven and the listing as a way to get installs.

## 4. Store text for Photo Info (STORE.md already does most of this)

- The name "Exif Info and Location Remover: Stayfile" is right: every top result for "exif" has "exif" in its name. Keep it.
- Make sure the first two lines of the description say, in plain words, that it **asks for no site access when installed** and asks for one site only when you right-click an image there. That's true per the manifest (optional_host_permissions only).
- No format lists and no keyword lists. Never name a rival.

## 5. Free ways to the first 10 Firefox installs (the CEO's question, evidence only)

Honest answer: none of these will bring 10 installs soon. The site has had about 50 visitors in 7 days (metrics), stores rank by users, and I found no thread asking for this.
1. **Install link at the moment of use (cheap, worth doing):** on `/heic-to-jpg/`, `/heic-to-png/` and `/heic-to-pdf/`, add one line under the download button, after a conversion succeeds and only when the browser is Firefox: "Converting iPhone photos often? Stayfile HEIC to JPG for Firefox does this offline from the toolbar." Link it to the Firefox listing. Show it once per visit, with no popup. Right now the link sits in a paragraph halfway down the page.
2. **Same for Photo Info, once it's public:** on `/remove-exif-data/`, after a file is cleaned in Firefox: "Check photos on web pages too: the Stayfile Photo Info add-on for Firefox." Link it to the listing. Don't add this until the listing is public.
3. **Mozilla Recommended:** not before the add-on has weeks of active use and good ratings. Don't apply yet.
4. **Communities:** none to suggest. Mozilla support's HEIC threads (1377612, 1436278, 1463411) are from 2022 to 2024 and closed to new answers. Bugzilla 1402293 (HEIF) is a bug tracker, and posting a link there would be spam. I found no current Reddit thread.

## 6. Cross-links once Photo Info is public (not before)

| From | Where on the page | Anchor | To |
|---|---|---|---|
| /guides/check-photo-metadata/ | the step about photos on web pages | "check a web image with the Photo Info add-on for Firefox" | /photo-info-extension/ |
| /guides/remove-location-from-photo/ | after the on-computer steps, one sentence | "the Firefox add-on does the same from the right-click menu" | /photo-info-extension/ |
| /remove-exif-data/ | section 5 item 2 above | as written there | the Firefox listing |
| /photo-info-extension/ | under "A store listing is not available yet" (replace that line) | "Add to Firefox" button | the Firefox listing |

Photo Info already links /heic-to-jpg/ for HEIC photos. Leave that as it is.

## 7. Merges and drops

None. The two photo-metadata guides answer different searches (checking a photo's details vs. removing its location). Keep them separate.
