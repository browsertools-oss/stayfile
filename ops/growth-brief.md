# Growth brief: 12-11-2026

From the head of growth. The boss reads this when planning. Web facts checked 12-11-2026 (evening Pacific). Check every Stayfile claim in code before writing it. Never name a competitor in copy or store text. This replaces the 12-09 brief. **Edge is dropped everywhere; ignore every Edge line in older briefs.**

## 1. Store status on 12-11 evening: nothing public yet

- Firefox: the public AMO API answers 401 ("not public") for both `stayfile-heic-to-jpg` and `stayfile-image-saver`, so both still wait on review. They don't appear in AMO search.
- Chrome: `chromewebstore.google.com/detail/dpjnndohimbmgoigicnkfbjbcamoaacg` redirects to `/detail/empty-title/...`, which means it isn't public.
- So no "Add to Firefox / Add to Chrome" link goes live yet. The `## Store watch` rule stands: switch a link only after the boss confirms the listing is public.

## 2. Firefox "heic to jpg" is still empty (AMO API, 12-11)

49 results. The HEIC converters: a viewer with 299 users (rating 1.0 from 1), a converter with 113 users (1.0 from 1), one with 9 users, and a multi-tool with 41 users and no ratings. Nothing has more than 300 users or a good rating. Our HEIC add-on can lead this search once it's public. On Chrome the same search is crowded: at least four HEIC converters, several saying "offline" or "no upload". Expect the first installs from Firefox.

## 3. First installs, free and inside store rules (priority order)

1. **Site → listing links on the day a listing goes public** (already in the plan). The pages that send HEIC readers: `/heic-to-jpg/` and `/heic-to-png/` (HEIC_EXT_LINE in src/components/ToolPage.astro; add a `heic-to-pdf` line too), and the guides `iphone-heic-photos-to-jpg`, `website-wont-accept-iphone-photo`, `open-heic-photos-on-chromebook`. On `/heic-to-jpg-extension/`: put the store button(s) above the fold, one per live store, in one line. Don't sniff the browser.
2. **New guide: `/guides/open-heic-photos-in-firefox/`** (build it now; it doesn't wait for review). Target phrases: "open heic in firefox", "firefox heic", "firefox can't open heic", "view heic in browser". Page one today is old Mozilla support threads (2022 to 2024), caniuse, a Bugzilla bug and generic "open HEIC on Windows" articles. No page answers the Firefox question directly. Facts the copy needs (all checked 12-11):
   - Firefox doesn't display HEIC/HEIF in any version (caniuse marks every Firefox version through 164 as unsupported). Chrome doesn't either; on the web only Safari 17+ does.
   - Mozilla's HEIF bug (1402293) has been open since 2017; the reasons given are patent licensing and the format's complexity. Don't predict a date.
   - Since Firefox 123, HEIC files are no longer greyed out in upload pickers, so a site may accept the file it can't show (link `website-wont-accept-iphone-photo`).
   - Ways out, in order: convert in the page (link `/heic-to-jpg/`, anchor "convert the HEIC to JPG in this tab"); the add-on (a link only once it's public, until then "a Firefox add-on is in review" or nothing); on Windows, the HEIF Image Extensions let Photos open the file, though they don't make any browser show it; on the iPhone, Settings > Camera > Formats > Most Compatible saves new photos as JPG.
   - One short section: "Why does my HEIC download instead of opening?" Firefox has no viewer for it, so it saves the file (Settings > General > Applications sets what happens).
   - Link it from `/heic-to-jpg/` (FAQ answer "Can Firefox open HEIC?") and from `iphone-heic-photos-to-jpg` next to its existing Firefox sentence.
3. **Ratings, honestly.** After a successful conversion, the add-on and `/heic-to-jpg-extension/` may show one plain line, "Like it? Rate it on Firefox Add-ons", linking to the live listing. No reward, no asking for five stars, no review swaps. Both stores ban incentivised reviews, and an account strike would hit every listing.
4. **Firefox Recommended program** (Mozilla's own "featured" path). Nominate by email to amo-featured@mozilla.org with the listing link and a short reason (Extension Workshop, checked 12-11). It's free. It wants polish, active upkeep and broad appeal, and the list rarely changes. That's for the owner, and only after a few weeks live with good ratings. Nothing for the crew now.
5. **Chrome Featured badge**: nominated by the publisher through the One Stop Support form ("My item" > nominate for a Featured badge). It's free and can't be bought. For the owner, after the listing is live and has some users. Nothing for the crew now.

## 4. Image saver (unchanged from 12-09)

Chrome: the old 1M-user leader is gone; look-alikes have 10,000 to 40,000 users. Lead with "collects no data". Firefox: two active leaders (79k and 23k users); our edge there is fewer permissions. On 12-11 the 1,886-user "Save Image As Type - WebP to JPG, PNG, PDF" was updated again (4.6 from 11). Don't expect much from Firefox for this one.

## 5. Pages that compete with each other

None found. The HEIC guides each target a different search (iPhone to JPG, a site rejecting the photo, Chromebook, and Firefox above). Keep them apart and link them to each other.

## 6. Site search (unchanged)

Our search tool still doesn't index stayfile.app for `site:`, so I have no position data. The page order from 12-02 stands: gif-to-pdf, avif-to-png, json-to-excel, gif-to-jpg, webp-to-pdf, excel-to-json, ico-to-png. The visitors column reads 0 for 12-09 and 12-10. The report's Cloudflare query is the suspect (see the CEO notes), not the site.
