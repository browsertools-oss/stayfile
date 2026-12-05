# Growth brief: 12-04-2026

From the head of growth. The boss reads this when planning. Store facts checked 12-04-2026. Check every Stayfile claim in code before writing it. Never name a competitor in copy or store text. This replaces the 12-02 brief. Sections 2 to 5 of the 12-02 brief (the nine pages Google shows, FAQs, links) still stand where not done; this brief adds the store research.

## 1. Chrome Web Store: what we are up against

Store search "save image as png" (12-04), top ten in order: three listings named "Save Image As PNG" (4.0, 4.4 Featured, 4.2 Featured), two named "Save image as Type" (5.0 Featured, 3.7), "Snag - Save Image As" (3.6), a "Save Image As PNG(TM)" with batch save and history (0 ratings), "Save Image As Type - WebP to JPG, PNG, PDF" (4.2), "Save image as jpg, png, webp, pdf" (4.6, says local, no tracking, bulk download of a page's images), and a PNG saver with AI background removal.
Store search "webp to png": mostly single-purpose WebP converters, ratings 0 to 4.4; one "Copy WebP as PNG" (clipboard).

User counts we could read:
| Listing | Users | Rating | Notes |
|---|---|---|---|
| Save Image as Type, with resize and background removal | ~40,000 | n/a | watermark, blur, batch zip |
| Save Image As Type (Featured) | ~30,000 | 4.6 (128) | |
| Save Image As Type - WebP to JPG, PNG, PDF | 10,000 | 4.2 (16) | updated 11-29-2026; free, donations; **discloses "User activity" data**, opt-out analytics |
| SaveAs - Image as PNG, JPG, WebP, PDF | 794 | 5.0 (3) | crop, PDF; "100% free, no paywalls" |

The 1M-user original is gone; nobody has taken its place. The leaders are at 10,000 to 40,000, and there are a dozen look-alike names.

**What this means for the listing (STORE.md):**
- Our name "Save Image as PNG, JPG or WebP: Stayfile" is right: store search matches the name first. Keep it.
- Our edge is the one thing the big ones can't say: **collects no data, no analytics, open source.** The 10,000-user rival discloses user activity data. In the dashboard's privacy tab, tick no data types (already planned), so the listing shows "does not collect or use your data". Make the description's second paragraph start with that, not the WebP/AVIF background.
- Put **AVIF** in the summary: "Right-click any image (WebP, AVIF and more) and save it as PNG, JPG or WebP. On your computer: no upload, no tracking." Check it stays under 132 characters.
- **Ratings decide rank among look-alikes.** Add one plain "Like it? Rate it in the store" link in the popup only (no pop-ups, no nag, no reward). It's allowed and it's the cheapest rank lever. Point it at the listing URL once the owner has one; until then hide it.

**Warning for the CEO's Pro plan (also in hq ops/growth.md):** at least two free rivals already save all of a page's images (one bulk-downloads, one zips), and free "image downloader" extensions do the same. The $4 "save every image as a zip" Pro competes with free. That doesn't block shipping; just don't count on the 1% buy rate.

## 2. Edge Add-ons: nearly empty

The top Edge result for "save image as png" is a **PNG-only add-on, about 1,000 users, last updated 10-2024**. Its listing says it hasn't been reviewed yet. We found no Edge add-on that saves as PNG, JPG and WebP. Our zip would be the best match on day one, so getting it listed matters more than polishing the wording.

Search terms in STORE.md (7 terms, 19 words): keep 1 to 4 (save image as png, webp to jpg, avif converter, right click download). Swap two weak ones for the store's own vocabulary:
- "picture format changer" → **"image type"** (the look-alike names all say "as Type")
- "photo saver" → **"jpeg webp gif bmp"** (formats it reads; check the code)
- keep "convert jpeg".
Recount words (21 max) and characters (30 per term) after the swap.

## 3. Site pages that feed the extension (already linked; no change)

Base footer and the `EXT_LINE` lines on tool pages already link `/image-saver/`. When the store listings exist, change "(not in the stores yet)" to "Add to Chrome" / "Add to Edge" links to the listings. That is the only cross-link change.

## 4. Site search (unchanged from 12-02)

Bing `site:stayfile.app` still shows nothing in our search tool on 12-04; Bing reports from the owner are not in yet. Keep the 12-02 order: gif-to-pdf, avif-to-png, json-to-excel, gif-to-jpg, webp-to-pdf, excel-to-json, ico-to-png.
