# Stayfile Image Saver: Chrome Web Store listing

Every field the dashboard asks for, copy-paste ready.

## Upload

Zip: dist/image-saver/stayfile-image-saver-0.1.0.zip after `npm run build`, or https://stayfile.app/image-saver/stayfile-image-saver-0.1.0.zip after the next deploy. Version in the zip: 0.1.0. Raise `version` in extension/manifest.json for every new upload.

## Owner check before upload

1. Open chrome://extensions, turn on Developer mode, click Load unpacked and pick the unzipped folder.
2. Right-click a photo on any news site and choose Save image as, then PNG.
3. Chrome asks once to allow access to site data. Click Allow.
4. The PNG appears in Downloads. Open it. Its name should follow the original image (photo.webp gives photo.png). If it is called download.png instead, tell the boss: the test browser on the runner names every download that way, so only a real browser can check this.
5. If the prompt never appears and the help page opens instead, tell the boss (the gesture rule in background.js).

## Name

Stayfile Image Saver. The manifest `name` is "Save Image as PNG, JPG or WebP: Stayfile", at 40 characters.

## Summary

Right-click any image (WebP, AVIF and more) and save it as PNG, JPG or WebP. On your computer: no upload, no tracking. The manifest `description` is 118 characters, under the 132 limit.

## Category

Tools. If the dashboard has no Tools, pick the closest under Productivity.

## Language

English.

## Description

Don't list image formats in the description. Chrome Web Store rejected 0.1.0 on December 10th, 2026 for keyword spam (reference Yellow Argon) over the line "WebP, AVIF, PNG, JPG, GIF and BMP".

```
Right-click any image on a web page and save it as PNG, JPG or WebP.

It collects no data: no analytics, no account, no ads. The picture is converted on your computer and never uploaded, and the source code is open.

Many sites now send pictures as WebP or AVIF, which some programs and upload forms still refuse. This extension adds one item to the right-click menu: Save image as, then PNG, JPG or WebP. The picture is converted on your computer and saved to your Downloads folder like any other download.

What it does
- Saves the image you right-clicked as PNG, JPG or WebP.
- Works with any image Chrome can display. An animated image is saved as its first frame.
- JPG has no transparency, so transparent areas turn white in a JPG. PNG and WebP keep them.
- Names the new file after the original image.

What it does not do
- It never uploads your images. The conversion runs inside Chrome on your computer.
- No analytics, no tracking, no ads, no affiliate links, and no code loaded from the internet. Everything it runs is in the package you install.

Permissions
- Context menus: to add Save image as to the right-click menu.
- Downloads: to save the converted file.
- Access to site data, asked the first time you use it, not at install: most images are stored on a different server than the page, and Chrome only lets the extension read the image you clicked with this permission. You can remove it at any time in Chrome's extension settings.

Open source
The full source is on GitHub: https://github.com/browsertools-oss/stayfile/tree/main/extension

Made by Stayfile, free file tools that run in your browser: https://stayfile.app/
```

## Single purpose

Save an image from a web page in another file format (PNG, JPG or WebP), converted on the user's computer.

## Permission justifications

- contextMenus: Adds the Save image as menu, with PNG, JPG and WebP, to the right-click menu on images. This menu is the extension's only way in.
- downloads: Saves the converted image to the user's Downloads folder.
- Host permission (optional `<all_urls>`): Asked the first time the user picks a format, not at install. The extension must read the image the user right-clicked, and most images are served from a different server than the page, so the extension cannot know the host ahead of time. It reads only that image, only after the user's click, and sends nothing anywhere.
- Remote code: No, I am not using remote code. All code is in the package.

## Data usage

Tick none of the data types. Certify all three statements: the data is not sold to third parties, not used for unrelated purposes, and not used for creditworthiness or lending.

## Links

- Privacy policy: https://stayfile.app/image-saver/privacy/
- Homepage: https://stayfile.app/image-saver/
- Support: https://stayfile.app/contact/

## Images

- Store icon: extension/icons/128.png
- Screenshots: extension/store/screenshot-1.png to screenshot-5.png, in that order
- Small promo tile: extension/store/promo-440x280.png

## Edge Add-ons

The same zip installs in Microsoft Edge. Upload dist/image-saver/stayfile-image-saver-0.1.0.zip in Partner Center (Edge, Create new extension). Partner Center takes the name and the short description from the manifest, so those two need no typing. Everything else, page by page:

Availability: Visibility Public. Markets: all markets.

Properties:
- Category: Photos. If Photos is not in the list, Productivity.
- Website: https://stayfile.app/image-saver/
- Support contact detail: https://stayfile.app/contact/
- Mature content: leave unticked.

Privacy:
- Single purpose: the text in the Single purpose section above.
- Permission justification: the three lines in the Permission justifications section above (contextMenus, downloads, host permission).
- Are you using remote code: No, I am not using remote code.
- Data usage: tick none of the data types. Tick all the certification boxes.
- Privacy policy URL: https://stayfile.app/image-saver/privacy/

Store listing, English (Details for English):
- Description (Partner Center asks for 250 to 10,000 characters; this is about 1,500):

```
Right-click any image on a web page and save it as PNG, JPG or WebP.

It collects no data: no analytics, no account, no ads. The picture is converted on your computer and never uploaded, and the source code is open.

Many sites now send pictures as WebP or AVIF, which some programs and upload forms still refuse. This extension adds one item to the right-click menu: Save image as, then PNG, JPG or WebP. The picture is converted on your computer and saved to your Downloads folder like any other download.

What it does
- Saves the image you right-clicked as PNG, JPG or WebP.
- Works with any image the browser can display. An animated image is saved as its first frame.
- JPG has no transparency, so transparent areas turn white in a JPG. PNG and WebP keep them.
- Names the new file after the original image.

What it does not do
- It never uploads your images. The conversion runs inside the browser on your computer.
- No analytics, no tracking, no ads, no affiliate links, and no code loaded from the internet. Everything it runs is in the package you install.

Permissions
- Context menus: to add Save image as to the right-click menu.
- Downloads: to save the converted file.
- Access to site data, asked the first time you use it, not at install: most images are stored on a different server than the page, and the browser only lets the extension read the image you clicked with this permission. You can remove it at any time in the browser's extension settings.

Open source
The full source is on GitHub: https://github.com/browsertools-oss/stayfile/tree/main/extension

Made by Stayfile, free file tools that run in your browser: https://stayfile.app/
```

- Extension logo: extension/store/logo-300.png (300 x 300).
- Small promotional tile: extension/store/promo-440x280.png.
- Large promotional tile: extension/store/promo-1400x560.png.
- Screenshots: extension/store/screenshot-1.png to screenshot-5.png (1280 x 800), in that order.
- YouTube video URL: leave empty.
- Search terms, seven terms, 19 words in all (the limits are 7 terms, 30 characters each, 21 words), no word used twice:
  1. save image as png
  2. webp to jpg
  3. avif converter
  4. right click download
  5. picture type changer
  6. photo saver
  7. convert jpeg

Notes for certification (paste on the Submit page):

```
No account or sign-in is needed. To test: open any web page with photos, right-click a photo, choose Save image as, then PNG. The first time, the browser asks to allow access to site data (an optional host permission, asked on first use instead of at install, because the image can be on any server). Click Allow. The PNG is saved to Downloads, named after the original image. JPG and WebP work the same way. If access is refused, a help page opens and explains why it is needed. The extension sends nothing anywhere and loads no remote code.
```

## Version 0.2.0 with Pro (paste when Pro ships)

Pro ships only after the owner has the Polar product. Until then nothing in this section is used. To turn Pro on (the boss plans it as one row):

1. In extension/pro.js set `PRO_ENABLED = true`, fill `POLAR_ORG_ID` with the Polar organization ID and `BUY_URL` with the Polar checkout link of the $4 product.
2. In extension/manifest.json set `"version": "0.2.0"`. Leave its permissions alone: the build adds `scripting` and `storage` to the zip's manifest when Pro is on, and the zip test checks it.
3. Add the Pro paragraph to /image-saver/ and the license key paragraph to /image-saver/privacy/ (texts below).
4. `npm run build && npm test`. The zip is dist/image-saver/stayfile-image-saver-0.2.0.zip.
5. The owner uploads it to both stores and pastes the texts below. Neither new permission shows a warning at install, so people who have 0.1.0 get the update without being asked again.

Description: add this block after the "What it does" list, in both stores.

```
Pro, $4 once
- Save every image on this page: right-click an empty part of a page and every picture on it is converted and saved as one zip file.
- Pick the format for the zip (PNG, JPG or WebP) and leave out small images such as icons with a size filter.
- Buy and enter your license key from the Pro link in the extension's toolbar window. Saving single images stays free.
```

New permission justifications, in both stores:
- scripting: Used only by the Pro item Save every image on this page. After the user picks it, the extension runs one small function in that tab that lists the addresses of the page's images. It reads nothing else on the page and changes nothing.
- storage: Keeps the Pro license key and the two Pro settings (the format and the smallest image size) on the user's computer.

Data usage: still tick none of the data types. The license key is a code bought from us, not personal data, and it is sent only to the payment provider's key check.

Notes for certification, add: "Pro (Save every image on this page) needs a license key. Test key: <the owner pastes a key made in Polar for the reviewers>."

Text for /image-saver/ (a new section titled "Pro"): "Pro costs $4 once and adds Save every image on this page: right-click an empty part of a page and every picture on it is converted to the format you pick and saved as one zip. A size filter leaves out icons and spacers. Single images stay free."

Text for /image-saver/privacy/ (a new section titled "License key"): "If you buy Pro, the extension sends your license key and our organization ID to Polar, the payment provider, once when you press Check key, to confirm the key is valid. Nothing else is sent: no images, no page addresses, no browsing history. The key and your two Pro settings are kept in the browser's extension storage on your computer."

## Firefox Add-ons

Firefox gets its own zip: dist/image-saver/stayfile-image-saver-0.1.0-firefox.zip after `npm run build`, or https://stayfile.app/image-saver/stayfile-image-saver-0.1.0-firefox.zip after the next deploy. Never upload the Chrome zip to Firefox, or the Firefox zip to Chrome or Edge.

Owner check before upload (the runner has no Firefox, so this is the only real Firefox test): open about:debugging in Firefox, click This Firefox, click Load Temporary Add-on and pick the -firefox zip. Open any web page with a WebP or JPG picture, right-click the picture, choose Save image as, then PNG. Firefox asks once for access to site data: allow it. A .png file must appear in Downloads. If nothing downloads, don't upload; tell the boss.

In the Firefox Add-on Developer Hub, choose Submit a New Add-on, then "On this site", and upload the -firefox zip. Compatibility: Firefox only; leave Firefox for Android unticked.

Source code question: answer No. Every file is plain JavaScript written by hand; nothing is minified or bundled.

Describe the add-on:
- Name: comes from the manifest (Save Image as PNG, JPG or WebP: Stayfile).
- Summary (118 characters): Right-click any image (WebP, AVIF and more) and save it as PNG, JPG or WebP. On your computer: no upload, no tracking.
- Description: the text in "## Description" above, with three changes: "any image Chrome can display" becomes "any image Firefox can display"; "runs inside Chrome on your computer" becomes "runs inside Firefox on your computer"; "and Chrome only lets the extension read" becomes "and Firefox only lets the add-on read", and "in Chrome's extension settings" becomes "in Firefox's add-on settings".
- Categories: Photos, Music & Videos, and Download Management.
- Support website: https://stayfile.app/contact/
- Homepage: https://stayfile.app/image-saver/
- License: MIT
- Privacy policy: not needed, it collects nothing. If the form asks, paste the text of https://stayfile.app/image-saver/privacy/

Notes to reviewer:
```
Plain hand-written JavaScript, nothing minified or bundled, no remote code, no data collected. Permissions: contextMenus (the Save image as menu on images) and downloads (saves the converted file). Access to all sites is optional and asked the first time the user saves an image, because most images are on a different server than the page and the add-on must fetch the one the user clicked to convert it. Source and build steps (Node 24, npm ci, npm run build): https://github.com/browsertools-oss/stayfile , folder extension/.
```

Images (Edit Product Page, after the first upload): screenshots extension/store/screenshot-1.png to screenshot-5.png, in that order. The icon comes from the zip.
