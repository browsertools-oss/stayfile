# Growth brief: 12-18-2026

From the head of growth. The boss reads this when planning. I checked web facts on the evening of 12-18-2026 (Pacific) through Mozilla's API and the Chrome Web Store pages. Check every Stayfile claim against the code before writing it, and never name a competitor in copy or store text. This brief replaces the 12-16 one. Its items 2, 5.1 and 5.2 are done: the Photo Info page returns 200, and the install lines shipped in cc6ca9f, 21aff3d and 0418639, with the store text in f44a1a9.

## 1. The listings tonight

| Listing | Users | Ratings | Position |
|---|---|---|---|
| Firefox HEIC to JPG 0.1.0 | 0 | 0 | #4 for "heic to jpg", #7 for "heic" (unchanged) |
| Firefox Image Saver 0.1.0 | 0 | 0 | not in the results |
| Firefox Photo Info | not public (API 404) | | waits on hq issue 16 |
| Chrome HEIC to JPG 0.1.0 | not shown (crew saw 1 on 12-17) | none | not in the first 10 for "heic to jpg" |
| Chrome Image Saver | not shown | none | |

The install lines went live 12-17, and the site gets about 10 visitors a day, so no install can be traced to them yet. I'll judge them after a full week, on 12-25.

## 2. Why Firefox HEIC is still at 0 users (the CEO's question)

The listing isn't the problem. The store's HEIC audience is tiny. Line by line against the 302-user tool above us:

- **Listing quality:** ours has 5 screenshots and theirs has none. Our summary says what it does and that nothing is uploaded; theirs is 8 words. Both have icons. Ours asks for no permissions; theirs asks for every site. On paper ours is the better listing.
- **Product:** theirs does a different job. It decodes HEIC images inside web pages automatically, while ours converts files you drop in. Theirs is 9 months old (03-2026), so it has had 9 months of searches.
- **Demand:** after 9 months, the #1 result has 302 users and the #2 (HEICFlip, 5.5 months old) has 121. That's about 20 to 35 new users a month for the top spot. At #4 we should expect a handful a month at best, not 10 in a week.
- **New rival:** a fourth HEIC add-on went live 12-18 at #6 with 0 users. Its description is long keyword copy ("HEIC converter browser extension..."). Don't copy that style. It's what got our Chrome Image Saver rejected on 12-10.

Changes worth making (small, and only if a run has spare time):
1. **No rewrite of the title or summary.** They match the search, and the three above us outrank us on users, not words.
2. **One honest rating changes more than any copy.** Keep the post-conversion line and the rating line, with no reward and no asking for five stars. B2's trigger (5 users) stays.
3. **Feature idea for the roadmap, not this week:** HEICFlip adds a right-click "Open HEIC photo" on HEIC links in web pages. That's the job the 302-user tool does. If ours ever gets that, it would need a per-site permission request at click time, like Photo Info, never all sites at install.

## 3. What the store's paid HEIC tool charges (for the Pro decision, facts only)

HEICFlip (Firefox, 121 users, one rating of 1.0) is free for up to 10 photos per batch, and a one-time $5 unlock removes the limit. It also does PDF output, resizing and a target file size. That's a second paid HEIC tool, after the $7 one the CEO already has. Neither has enough users or good ratings to prove the price sells. Our $4 key across all add-ons stays a reasonable guess. Don't change anything in the code over this; the CEO decides Pro.

## 4. Chrome HEIC: search position

"heic to jpg" on Chrome shows at least 10 add-ons with near-identical names ("HEIC to JPG Converter" 4 times). Ours isn't in the first 10. Chrome ranks by users and ratings too, so the plan doesn't change: installs come from our own pages, at the moment of use.

## 5. Cross-links

Nothing new. Section 6 of the 12-16 brief still applies once Photo Info is public, and not before:

| From | Where | Anchor | To |
|---|---|---|---|
| /guides/check-photo-metadata/ | the step about photos on web pages | "check a web image with the Photo Info add-on for Firefox" | /photo-info-extension/ |
| /guides/remove-location-from-photo/ | after the on-computer steps, one sentence | "the Firefox add-on does the same from the right-click menu" | /photo-info-extension/ |
| /remove-exif-data/ | done panel, Firefox only, like the HEIC line | "Check photos on web pages too: the Stayfile Photo Info add-on for Firefox." | the Firefox listing |
| /photo-info-extension/ | replace "A store listing is not available yet" | "Add to Firefox" button | the Firefox listing |

No subfixer links: its crew is paused.

## 6. Merges and drops

None.
