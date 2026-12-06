# Stayfile Image Saver

A browser extension for Chrome, Edge and Firefox. Right-click an image and save it as PNG, JPG or WebP, converted on your computer.

## What it does

- Adds one item to the right-click menu on images: Save image as, then PNG, JPG or WebP.
- Reads the images the browser can show: WebP, AVIF, PNG, JPG, GIF and BMP. An animated GIF or WebP is saved as its first frame.
- Names the new file after the original image and saves it to your Downloads folder.
- JPG has no transparency, so transparent areas turn white in a JPG. PNG and WebP keep them.

It does not upload your images. The conversion runs in the browser, there is no analytics, no account and no ads, and it loads no code from the internet.

## Permissions

- Context menus: adds Save image as to the right-click menu on images.
- Downloads: saves the converted file to your Downloads folder.
- Access to site data, asked the first time you pick a format and not at install: most images sit on a different server than the page, so the extension needs this to read the image you clicked. You can remove it at any time in the browser's extension settings.

## Files

- `manifest.json`: the extension's name, version and permissions.
- `background.js`: the service worker that builds the menu and runs a save.
- `convert.js`: turns the image bytes into PNG, JPG or WebP in an offscreen document.
- `collect.js`: finds the images on a page for the Pro save.
- `zip.js`: packs the converted images into one zip for the Pro save.
- `pro.js`: the Pro flag, the Polar key check and the two Pro settings.
- `pro.html` and `pro-page.js`: the Pro page with the buy link, the key check and the settings.
- `popup.html` and `popup.js`: the toolbar popup and its Pro line.
- `help.html` and `help.js`: the page that opens when an image cannot be saved.

Pro is switched off by `PRO_ENABLED` in `pro.js` until it is sold. The source manifest stays at context menus and downloads; the build adds Pro's permissions to the zip's manifest only when the flag is on.

## Build and test

`npm run build` writes `dist/image-saver/stayfile-image-saver-<version>.zip` and runs the build for the website. `npm test` loads the extension in real Chrome (test/extension.test.ts, test/extension-pro-chrome.test.ts); the zip test is test/extension-zip.test.ts.

## Load it yourself

Open the browser's extensions page, turn on Developer mode, choose Load unpacked, and pick this folder.

## Firefox

`npm run build` also writes `dist/image-saver/stayfile-image-saver-<version>-firefox.zip`: the same files, with a manifest that uses a background script in place of the service worker and adds the Firefox settings (add-on id image-saver@stayfile.app, Firefox 140 or later, no data collected). In Firefox the saved file is handed to the downloads API as a blob: URL, because Firefox refuses data: URLs there. To try it, open about:debugging, click This Firefox, click Load Temporary Add-on and pick that zip. Build steps for reviewers: Node 24, `npm ci`, `npm run build` in the repository root. Nothing is minified or bundled.

## Privacy

What the extension touches and what it collects, which is nothing: https://stayfile.app/image-saver/privacy/
