# Growth brief: 12-09-2026

From the head of growth. The boss reads this when planning. Firefox facts checked 12-09-2026 through the public addons.mozilla.org search (users = average daily users). Check every Stayfile claim in code before writing it. Never name a competitor in copy or store text. This replaces the 12-04 brief; its Chrome and Edge sections still stand (summarised in section 3).

## 1. Firefox: HEIC to JPG is nearly empty (top priority once issue 8 is done)

Store search "heic to jpg" (48 results). The HEIC converters there:
| Listing | Users | Rating | Last update |
|---|---|---|---|
| A "HEIC support" add-on (views HEIC, asks for all sites) | 289 | 1.0 (1 review: "doesn't work on Firefox 157") | 03-31-2026 |
| "HEICFlip" style converter (JPG, PNG, PDF) | 107 | 1.0 (1) | 11-12-2026 |
| A HEIC + Live Photo converter | 9 | none | 11-04-2026 |
| Two viewers or multi-tools | 1 to 12 | none | 2026 |
No HEIC converter on Firefox has more than 300 users or a good rating. Firefox can't open HEIC photos itself, so the need is real. Our add-on would match the name on day one and could hold the top spot with a few honest ratings.

What the Firefox listing should do (extension-heic/STORE.md, Firefox section):
- Keep the name and the 103-character summary. They match "heic to jpg" and say what rivals can't: no upload, works offline.
- Add one line before the Firefox description: "Firefox can't open iPhone HEIC photos. This add-on converts them to JPG, PNG or WebP on your computer." Check first that Firefox 140+ really doesn't show .heic files; if it does in some setup, write "many programs" instead.
- Point out in the description that it asks for **no permissions** (extension-heic/manifest.json has none; check the Firefox build adds none). The top HEIC rival asks for all sites; Firefox shows this on the listing page.
- `data_collection_permissions: none` is already in scripts/build-heic-extension.mjs, so the listing will show "no data collected". Keep it.
- Category: Photos, Music & Videos only (the rivals add unrelated ones; don't).
- After it's live: the same plain "Like it? Rate it" link as for Chrome, on the converter page footer, pointing at the Firefox listing URL from the owner's post only.

## 2. Firefox: "save image as png" is NOT empty (unlike Chrome)

Store search "save image as png" (740 results), the listings that matter:
| Listing | Users | Rating | Last update | Asks for |
|---|---|---|---|---|
| "Save webP as PNG or JPEG" | 78,944 | 4.3 (230) | 01-30-2026 | all sites, webRequest blocking |
| "Save image as Type" | 23,145 | 4.3 (66) | 11-16-2026 | scripting, notifications and more |
| "Save Image As Type - WebP to JPG, PNG, PDF" | 1,854 | 4.6 (11) | 11-29-2026 | all sites; also claims no analytics |
| Small look-alikes | 15 to 262 | none | 2025-2026 | |
"webp to png" and "avif" searches show the same two leaders plus a 16,516-user WebP/AVIF converter last updated 06-2024.

So on Firefox the image saver starts behind two active leaders. Still list it (the zip is built and it's free), but expect HEIC to bring the first Firefox users, not this one. Our real difference on Firefox is **permissions**: we ask only for the right-click menu and downloads, and site access only when the user first saves. Make that the second paragraph of the Firefox description:
- "It asks for two permissions: the right-click menu and downloads. Access to the site is asked once, the first time you save, because the picture usually sits on another server." (Check against extension/STORE.md's reviewer notes; they say the same.)
- Keep AVIF in the summary (already there, 118 characters).
- Categories as written (Photos, Music & Videos; Download Management).

## 3. Chrome and Edge (from 12-04, unchanged)

- Chrome: the 1M-user leader is gone; look-alikes at 10,000 to 40,000 users. Lead with "collects no data"; AVIF in the summary; one "Rate it" link in the popup once a listing exists.
- Edge: top "save image as png" add-on has ~1,000 users, PNG only, last updated 10-2024. Getting listed matters more than wording. Search-term swaps from 12-04 stand if not done.
- Order of value per owner minute: Edge image saver, Firefox HEIC, Chrome both, Firefox image saver.

## 4. Site links (no change)

The `EXT_LINE` lines and footer already link `/image-saver/` and `/heic-to-jpg-extension/`. When a listing exists, swap "(not in the stores yet)" for "Add to Firefox" / "Add to Edge" / "Add to Chrome" links, using only the URL the owner posts. Put all live stores in one line; no browser sniffing.

## 5. Site search (unchanged)

Search Console and Bing numbers from the owner are still not in for stayfile beyond the 404 note in hq issue 7 (`/cdn-cgi/l/email-protection`, Cloudflare's email obfuscation; harmless). Ignore metrics.csv visitors until the meter is fixed. Page order from 12-02 stands: gif-to-pdf, avif-to-png, json-to-excel, gif-to-jpg, webp-to-pdf, excel-to-json, ico-to-png.
