# Stayfile HEIC to JPG

A browser extension for Chrome, Edge and Firefox. Click the toolbar button, drop iPhone HEIC or HEIF photos on the page that opens, and save them as JPG, PNG or WebP, converted on your computer.

## What it does

- Converts HEIC and HEIF photos to JPG, PNG or WebP, one at a time or all in one zip.
- Lets you set the quality for JPG and WebP (92 by default).
- Keeps the file name: IMG_0042.HEIC becomes IMG_0042.jpg.
- Leaves location and other photo data out of the new file.

It does not upload your photos. The conversion runs in the browser, there is no analytics, no account and no ads, and it loads no code from the internet.

## Permissions

None. The extension asks for no permissions and does not read web pages. The content security policy adds 'wasm-unsafe-eval' (the browser's minimum policy for extension pages) so the bundled HEIC decoder, compiled to WebAssembly, can run.

## Files

- `manifest.json`: the extension's name, version and icons.
- `background.js`: the service worker that opens the converter page from the toolbar button.
- `convert.html`, `convert.css` and `convert.js`: the converter page and its script.
- `heic.js`: decodes HEIC with the bundled libheif and encodes JPG, PNG or WebP.
- `zip.js`: packs the converted photos into one zip.
- `vendor/`: libheif-js, made by `npm run build` from node_modules and never committed.

## Build and test

`npm run build` writes `dist/heic-to-jpg-extension/stayfile-heic-to-jpg-<version>.zip` and runs the build for the website. `npm test` runs the zip and manifest tests and loads the extension in real Chrome (test/extension-heic-chrome.test.ts).

## Load it yourself

Run `npm run build` first, so `vendor/` exists. Open the browser's extensions page, turn on Developer mode, choose Load unpacked, and pick this folder.

## Firefox

`npm run build` also writes `dist/heic-to-jpg-extension/stayfile-heic-to-jpg-<version>-firefox.zip`. It holds the same files as the Chrome zip; only its manifest differs: a background script in place of the service worker, and the Firefox settings (add-on id heic-to-jpg@stayfile.app, Firefox 140 or later, no data collected). To try it, open about:debugging in Firefox, click This Firefox, click Load Temporary Add-on and pick that zip.

How the zip is made, for Mozilla's reviewers: Node 24, then `npm ci` and `npm run build` in the repository root. No file is minified or bundled by us. `vendor/libheif-bundle.js` is `libheif-wasm/libheif-bundle.mjs` from the npm package libheif-js 1.23.5, copied unmodified by scripts/vendor.mjs; only the file name ending changes from .mjs to .js. `test/extension-heic.test.ts` checks that the bytes match.

## License

The HEIC decoder is libheif-js (LGPL-3.0), shipped unmodified with its LICENSE and NOTICE in `vendor/`.

## Privacy

What the extension touches and what it collects, which is nothing: https://stayfile.app/heic-to-jpg-extension/privacy/
