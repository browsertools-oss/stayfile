# Stayfile HEIC to JPG: Chrome Web Store listing

Every field the dashboard asks for, copy-paste ready.

## Upload

Zip: dist/heic-to-jpg-extension/stayfile-heic-to-jpg-0.1.0.zip after `npm run build`, or https://stayfile.app/heic-to-jpg-extension/stayfile-heic-to-jpg-0.1.0.zip after the next deploy. Version in the zip: 0.1.0. Raise `version` in extension-heic/manifest.json for every new upload. Use the same developer account as the image saver.

## Owner check before upload

1. Open chrome://extensions, turn on Developer mode, click Load unpacked and pick the unzipped folder.
2. Click the extension's toolbar button. The converter page opens in a new tab.
3. Drop a .heic or .heif photo on the page, or click to pick one, and leave the format as JPG.
4. The page lists the new file as IMG_0042.jpg. Click the name. The JPG appears in Downloads.
5. If the page says the file could not be read, or no file downloads, tell the boss: the test browser on the runner cannot reach a real iPhone photo store, so only a real browser can check this.

## Name

HEIC to JPG Converter: Stayfile. The manifest `name` is "HEIC to JPG Converter: Stayfile", at 31 characters.

## Summary

Convert iPhone HEIC photos to JPG, PNG or WebP on your computer. No upload, no tracking, works offline. The manifest `description` is 103 characters, under the 132 limit.

## Category

Photos. If the dashboard does not offer Photos, pick Tools.

## Language

English.

## Description

Name the output formats once, in the first line, and nowhere else in the description. Chrome Web Store rejected the image saver on 12-10-2026 for keyword spam over a list of formats.

```
Convert iPhone HEIC photos to JPG, PNG or WebP, on your computer.

It collects no data: no upload, no analytics, no account and no ads. The decoder is inside the extension, so your photos never leave your computer and it works without an internet connection.

iPhones save photos as HEIC, which many Windows programs, some Chromebooks and many upload forms do not open. Click the toolbar button, drop your .heic or .heif files on the page that opens, pick the format you need, and save the copies one by one or all in one zip.

What it does
- Converts HEIC and HEIF photos from an iPhone or any other phone.
- Lets you set the quality for smaller or sharper files (92 by default).
- Saves each photo on its own, or all of them as one zip.
- Keeps the file name: IMG_0042.HEIC becomes IMG_0042.jpg.
- Leaves location and other photo data out of the new file.

What it does not do
- It never uploads your photos. The conversion runs in your browser on your computer.
- It does not read web pages and asks for no permissions.
- No analytics, no tracking, no ads, and no code loaded from the internet.

Open source
The decoder is libheif (LGPL-3.0), included unmodified. The full source is on GitHub: https://github.com/browsertools-oss/stayfile/tree/main/extension-heic

Made by Stayfile, free file tools that run in your browser: https://stayfile.app/
```

## Single purpose

Converts HEIC and HEIF photos the user picks into JPG, PNG or WebP files, on the user's computer.

## Permission justifications

None. The extension asks for no permissions.

Note for the reviewer: The content security policy adds 'wasm-unsafe-eval' (Chrome's minimum policy for extension pages) to run the bundled HEIC decoder, libheif compiled to WebAssembly, in vendor/libheif-bundle.js. No code is fetched from the internet.

Remote code: No, I am not using remote code.

## Data usage

Tick none of the data types. Certify all three statements: the data is not sold to third parties, not used for unrelated purposes, and not used for creditworthiness or lending. Does not collect or use your data.

## Links

- Website: https://stayfile.app/heic-to-jpg-extension/
- Privacy policy: https://stayfile.app/heic-to-jpg-extension/privacy/
- Support: https://stayfile.app/contact/

## Images

- Store icon: extension-heic/icons/128.png
- Screenshots: extension-heic/store/screenshot-1.png to screenshot-5.png, in that order
- Small promo tile: extension-heic/store/promo-440x280.png

## Edge Add-ons

The same zip installs in Microsoft Edge. Upload dist/heic-to-jpg-extension/stayfile-heic-to-jpg-0.1.0.zip in Partner Center (Edge, Create new extension). Partner Center takes the name and the short description from the manifest, so those two need no typing. Everything else, page by page:

Availability: Visibility Public. Markets: all markets.

Properties:
- Category: Photos. If Photos is not in the list, Tools.
- Website: https://stayfile.app/heic-to-jpg-extension/
- Support contact detail: https://stayfile.app/contact/
- Mature content: leave unticked.

Privacy:
- Single purpose: the text in the Single purpose section above.
- Permission justification: none, the extension asks for no permissions. The content security policy allows 'wasm-unsafe-eval' (the browser's minimum policy for extension pages) to run the bundled HEIC decoder, libheif compiled to WebAssembly. No code is fetched from the internet.
- Are you using remote code: No, I am not using remote code.
- Data usage: tick none of the data types. Tick all the certification boxes.
- Privacy policy URL: https://stayfile.app/heic-to-jpg-extension/privacy/

Store listing, English (Details for English):
- Description (Partner Center asks for 250 to 10,000 characters; this is about 1,500):

```
Convert iPhone HEIC photos to JPG, PNG or WebP, on your computer.

It collects no data: no upload, no analytics, no account and no ads. The decoder is inside the extension, so your photos never leave your computer and it works without an internet connection.

iPhones save photos as HEIC, which many Windows programs, some Chromebooks and many upload forms do not open. Click the toolbar button, drop your .heic or .heif files on the page that opens, pick the format you need, and save the copies one by one or all in one zip.

What it does
- Converts HEIC and HEIF photos from an iPhone or any other phone.
- Lets you set the quality for smaller or sharper files (92 by default).
- Saves each photo on its own, or all of them as one zip.
- Keeps the file name: IMG_0042.HEIC becomes IMG_0042.jpg.
- Leaves location and other photo data out of the new file.

What it does not do
- It never uploads your photos. The conversion runs in your browser on your computer.
- It does not read web pages and asks for no permissions.
- No analytics, no tracking, no ads, and no code loaded from the internet.

Open source
The decoder is libheif (LGPL-3.0), included unmodified. The full source is on GitHub: https://github.com/browsertools-oss/stayfile/tree/main/extension-heic

Made by Stayfile, free file tools that run in your browser: https://stayfile.app/
```

- Extension logo: extension-heic/store/logo-300.png (300 x 300).
- Small promotional tile: extension-heic/store/promo-440x280.png.
- Large promotional tile: extension-heic/store/promo-1400x560.png.
- Screenshots: extension-heic/store/screenshot-1.png to screenshot-5.png (1280 x 800), in that order.
- YouTube video URL: leave empty.
- Search terms, seven terms, 17 words in all (the limits are 7 terms, 30 characters each, 21 words), no word used twice:
  1. heic to jpg
  2. heif converter
  3. iphone photo
  4. apple image format
  5. png webp
  6. offline batch
  7. jpeg zip download

Notes for certification (paste on the Submit page):

```
No account or sign-in is needed. To test: click the extension's toolbar button, then drop the HEIC file from the test notes on the page, and pick JPG. A sample HEIC is in the source repository at test/fixtures/sample.heic. The JPG is listed on the page; click its name to save it. PNG and WebP work the same way. The extension sends nothing anywhere and loads no remote code.
```

## Firefox Add-ons

Firefox gets its own zip: dist/heic-to-jpg-extension/stayfile-heic-to-jpg-0.1.0-firefox.zip after `npm run build`, or https://stayfile.app/heic-to-jpg-extension/stayfile-heic-to-jpg-0.1.0-firefox.zip after the next deploy. Never upload the Chrome zip to Firefox, or the Firefox zip to Chrome or Edge.

Owner check before upload: open about:debugging in Firefox, click This Firefox, click Load Temporary Add-on and pick the -firefox zip. Then do steps 2 to 4 of "Owner check before upload" above. Firefox removes a temporary add-on when it closes.

In the Firefox Add-on Developer Hub, choose Submit a New Add-on, then "On this site", and upload the -firefox zip. Compatibility: Firefox only; leave Firefox for Android unticked for 0.1.0.

Source code question: answer No. Our files are plain JavaScript written by hand, not minified or bundled. The one minified file is a third-party library used unmodified; the reviewer notes below link it, as Mozilla's third-party library rules ask.

Describe the add-on:
- Name: comes from the manifest (HEIC to JPG Converter: Stayfile).
- Summary (103 characters): Convert iPhone HEIC photos to JPG, PNG or WebP on your computer. No upload, no tracking, works offline.
- Description: the text in "## Description" above, as it is.
- Categories: Photos, Music & Videos.
- Support website: https://stayfile.app/contact/
- Homepage: https://stayfile.app/heic-to-jpg-extension/
- License: MIT
- Privacy policy: not needed, it collects nothing. If the form asks, paste the text of https://stayfile.app/heic-to-jpg-extension/privacy/

Notes to reviewer:
```
vendor/libheif-bundle.js is libheif-js 1.23.5 from npm, the file libheif-wasm/libheif-bundle.mjs, unmodified. Only the file name ending changed from .mjs to .js so the extension page loads it as a script. npm: https://www.npmjs.com/package/libheif-js/v/1.23.5 and the file: https://unpkg.com/libheif-js@1.23.5/libheif-wasm/libheif-bundle.mjs . It is listed in package.json of https://github.com/browsertools-oss/stayfile . The content security policy adds 'wasm-unsafe-eval' only to run this bundled WebAssembly decoder. No code is loaded from the internet. The add-on asks for no permissions and collects no data. All other files are hand-written, unminified JavaScript. Build steps: Node 24, npm ci, npm run build; the zip is dist/heic-to-jpg-extension/stayfile-heic-to-jpg-0.1.0-firefox.zip. Full steps in extension-heic/README.md.
```

Images (Edit Product Page, after the first upload): screenshots extension-heic/store/screenshot-1.png to screenshot-5.png, in that order. The icon comes from the zip.
