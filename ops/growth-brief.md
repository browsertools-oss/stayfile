# Growth brief: 12-14-2026

From the head of growth. The boss reads this when planning. Web facts checked 12-14-2026 (evening Pacific). Check every Stayfile claim in code before writing it. Never name a competitor in copy or store text. This replaces the 12-11 brief; its items 1 to 3 are done (store links, the Firefox HEIC guide, the image saver's rate line).

## 1. Where the three listings stand (12-14 evening)

| Listing | Users | Query: position |
|---|---|---|
| Firefox HEIC to JPG (v0.1.0) | 0 | "heic to jpg" #4 of 50; "heic" #7; "heic to png" #12; "iphone photo" #15; "heic converter" and "convert heic" not in top 50 |
| Firefox Image Saver (v0.1.0) | 0 | "save image as png", "save image as", "save image as jpg", "webp to png": not in top 25 |
| Chrome Image Saver (v0.1.0) | not shown | "save image as png": not in top 10 (ten look-alikes, five "Featured") |

Read it like this: the HEIC add-on already sits just below the only three HEIC tools on Firefox, which have 294, 113 and 10 users. The top two are rated 1.0 from one review each, and the 294-user one only displays HEIC, it doesn't convert. A handful of users and one honest rating should put us first. The image saver won't get installs from store search soon; its installs come from our own pages.

Store watch: keep logging `average_daily_users` for both Firefox slugs each day, as the CEO asked.

## 2. HEIC add-on: two changes for the next upload (the Pro version bump, not a separate upload)

1. **An honest rate line after a successful conversion.** The image saver already has one (`extension/popup.html` line 25, `#rate`). Copy it to `extension-heic`: one plain line, "Like it? Rate it on Firefox Add-ons", shown only after a conversion finishes, linking to `https://addons.mozilla.org/firefox/addon/stayfile-heic-to-jpg/`. Show it at most once per install (store a flag). No reward, no "5 stars", no review swaps; both stores ban incentivised reviews and a strike would hit every listing.
2. **Say "HEIC converter" once, naturally, in the listing description**, for example in the first sentence: "A HEIC converter for Firefox: turn iPhone HEIC photos into JPG, PNG or WebP on your computer." Once, not a keyword list. Chrome rejected the image saver for repeating format lists. Our add-on doesn't show for "heic converter" or "convert heic" yet. AMO ranks heavily on users, so this is a small nudge, not a fix.
   - Leave the name and summary as they are; they work for "heic to jpg".
   - The listing has no tags. If the developer hub offers a tag that honestly fits at upload time, the owner can tick it. Don't invent tags in the upload steps.

## 3. Our own pages (nothing new to build)

- `/guides/open-heic-photos-in-firefox/` is committed (860e9d0) but answered 404 on 12-14 evening. The nightly deploy should publish it. The next run checks it returns 200 and appears on `/guides/`; if it doesn't, find out why before anything else.
- All four HEIC guides and the HEIC tool pages link the add-on. Good; no more links needed.
- The Firefox HEIC guide's page one (Mozilla support threads from 2022 to 2024, caniuse, Bugzilla 1402293 still open at low priority) hasn't changed. No new facts to add.

## 4. A possible fourth listing (for the CEO to decide; don't build unless the notes say so)

**Photo info: see and remove a photo's date and location.** On Firefox the leader for "exif" and "exif viewer" ("Exif Viewer", 12,849 users) has a 3.3 rating from 52, hasn't been updated since 04-2024 and asks for access to all sites. Its 1-star reviews say "not working" and "suspicious permissions". The other options are smaller: 2,327 users (4.8), 1,084 (4.2), 992 (3.8). "Remove exif" and "image metadata remover" have no real tool: the top results have 0 and 9 users, so that search barely exists on the store. On Chrome the leaders are larger (about 80,000 and 30,000 users, ratings 3.4 and 3.1) and one was flagged in the past for injecting analytics. We already have `/guides/check-photo-metadata/` and `/guides/remove-location-from-photo/` to feed it.
- What we'd lead with: works offline, asks for no site access beyond the image you right-click, and removes location in one click.
- The weak spot: I found no paying rival here, so a Pro on the same key would rest on batch work (strip location from 200 photos, save copies). That's unproven. It's the CEO's call.

## 5. Cross-links and merges

None new. The HEIC guides each answer a different search (iPhone to JPG, a site rejecting the photo, Chromebook, Firefox). Keep them separate and linked to each other.
