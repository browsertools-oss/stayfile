# Growth brief: 12-02-2026

From the head of growth. The boss reads this when planning. Web facts checked 12-02-2026. Check every Stayfile claim in code before writing it. Never name a competitor site in copy. Stayfile is not affiliated with WhatsApp, Telegram or Meta. This replaces the 11-27 brief.

## Where we stand: Google already shows us, on page 5

The owner pasted Search Console (28 days to 11-30, hq issue 3): **121 pages indexed, 17 not**; 1 click, 1,250 impressions, average position 44. Impressions come from **image and data converters, not the chat pages**:

| Page | Impressions | Top query |
|---|---|---|
| /gif-to-pdf/ | 159 | "gif to pdf" (and "new gif to pdf" 63) |
| /avif-to-png/ | 119 | "avif to png" 46 |
| /json-to-excel/ | 99 | "json to excel" 35 |
| /gif-to-jpg/ | 97 | "gif to jpg" 30 |
| /guides/iphone-heic-photos-to-jpg/ | 85 | |
| /webp-to-pdf/ | 67 | "webp to pdf" 48 |
| /excel-to-json/ | 66 | "excel to json" 39 |
| /ico-to-png/ | 39 | "ico to png" 16 |
| /resize-png/ | 34 | |

Bing Webmaster Tools import done 12-02 by the owner; sitemap submitted, reports in about 48 hours.

**What this means:** Google is testing these nine pages. Moving them from position 44 toward 15 is the cheapest traffic we have. The chat pages have no impressions yet; keep them, but they are not this week's lever.

## 1. Home page "Most asked for" list (one-line change, do first)

`src/pages/index.astro` line 6, `POPULAR`, lists ten pages; **none of them** has search impressions. Replace with: `gif-to-pdf`, `avif-to-png`, `json-to-excel`, `gif-to-jpg`, `webp-to-pdf`, `excel-to-json`, `whatsapp-chat-to-excel`, `telegram-chat-to-excel`, `csv-to-ics`, `ico-to-png`. Home links tell Google which pages matter most.

## 2. Sharpen the nine pages above, in table order

Each page: phrase in title and H1 (already true), a first paragraph that answers the query in one sentence, the thin-page check passing, and 2 FAQs that answer what page one leaves out. Facts from page one (12-02):

- **/gif-to-pdf/** Page one is a big PDF brand in a dozen country copies, two PDF-suite sites, an upload converter, a CDN vendor and one GIF site. Smallpdf-style tools keep **only the first frame**; the one GIF site that puts **every frame on its own page uploads the file**. Our page keeps the first frame too (src/site.ts about line 684). **Candidate option (boss decides; it's an option on an existing page, not a new page):** a checkbox "Every frame as its own page" using the browser's `ImageDecoder` (`decode({frameIndex})`); hide the checkbox where `ImageDecoder` is missing, and keep first-frame as the default. If built, update the lede, the "What happens to the animation?" FAQ and `description` to say so. If not, add FAQ "Can I get every frame as a page?" → "Not yet; save the frames as PNG first" only if a frames tool exists here (grep). Also say in a FAQ that transparent areas become white (true per the "more" text).
- **/avif-to-png/** Page one: upload converters, image CDNs, a code-tools site. One browser-only tool says it outputs **only the first frame of an animated AVIF**; the upload one makes APNG. FAQs to add, only if the code agrees: "Is transparency kept?" (PNG keeps alpha, so it should be yes; check the canvas path doesn't fill white) and "What about animated AVIF?" (say exactly what happens, probably first frame).
- **/json-to-excel/** and **/excel-to-json/** Page one: an office-suite tool, a document-API blog, an Excel add-in whose **nested-JSON depth and delimiter are paid features**, and Product Hunt/DEV posts. People search "nested json to excel". If our converter flattens nested objects to `parent.child` columns (check src/lib), say so in the lede and a FAQ "Does it handle nested JSON?" with a 3-line example. Same for arrays (joined, or one row each? say which). Excel to JSON: FAQ "Does it keep numbers as numbers and dates as text?" only if true.
- **/gif-to-jpg/**, **/webp-to-pdf/**, **/ico-to-png/** same pattern: one FAQ each on transparency/animation/size (ICO: which of the sizes inside the .ico is saved; "pick the biggest" if the code does that).
- **/guides/iphone-heic-photos-to-jpg/** 85 impressions with no tool page in the list: make sure its first screen links `/heic-to-jpg/` with anchor "convert HEIC to JPG".

## 3. Chat pages (kept from 11-27, lower priority)

`/whatsapp-chat-to-excel/` is still the most open chat phrase ("no free option produces a spreadsheet from a WhatsApp chat" on page one). `/telegram-chat-to-excel/`: page one (12-02) is still a DEV post, Telegram's schema doc, Python scripts and gists, and one new **viewer** (reads the export, no Excel). No in-browser Telegram-to-Excel converter yet. No copy change needed; it's young. Instagram JSON stays behind the CEO's gate.

## 4. Links

- Inside: `/gif-to-pdf/` FAQ on quality → `/png-to-pdf/` (already says "PNG to PDF page"; make it a link). `/json-to-excel/` ↔ `/excel-to-json/` "the other direction" line under the steps, if not there.
- Cross-venture: nothing new is natural this week.

## 5. Not indexed (17)

10 "Discovered, not indexed", 5 "Crawled, not indexed", 1 redirect, 1 404. The thin-page work is the right fix. Find the 404 (owner can name the URL from Search Console; until then check `_redirects` covers every slug removed in run 1).
