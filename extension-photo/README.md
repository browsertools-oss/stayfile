# Stayfile Photo Info

A browser extension for Firefox and Chrome. Right-click an image (or open a photo from your computer with the toolbar button) to see its date taken, camera, size and location, and save a copy without the location or without any metadata.

## What it does

- Reads the Exif and other metadata blocks of JPG and PNG photos.
- "Save a copy without the location" keeps the date taken, the camera and the rotation in a new small Exif block, and drops the location and everything else.
- "Save a copy with no metadata" drops every metadata block and keeps only the rotation, so the photo stays upright.
- The image data is copied byte for byte. Nothing is decoded or compressed again.

It uploads nothing, has no analytics, no account and no ads, and loads no code from the internet.

## Permissions

- `contextMenus`: the "Photo info and location" item on images.
- `optional_host_permissions: <all_urls>`: nothing is granted at install. On a menu click the extension asks for that one image's site (`https://host/*`), only to download the image you right-clicked.

## Files

- `manifest.json`: name, version, permissions and icons.
- `background.js`: the menu item, the per-site permission request, and the toolbar button. Both open `info.html`.
- `info.html`, `info.css`, `info.js`: the page that opens a photo, shows the table and makes the two copies as download links.
- `photo.js`: plain functions (file kind, table rows, the two copies, file names).
- `exif.js`: made by the build from `src/lib/exif.ts`, the same code the stayfile.app Remove photo data page uses, with the TypeScript types removed. Git-ignored.
- `exif-write.js`: writes the small Exif block (camera, rotation, date taken) for the copy without the location.
- `pro.js`: the Pro switch, off. With Pro on, `license.js`, `pro-ui.js` and `zip.js` go into the zips: one Stayfile Pro key removes the location from many photos at once and saves them as one zip.
- `store/`: the icon artwork, store screenshots and promo tile (made by test/extension-photo-assets.test.ts when missing).

## Build

Node 24, then `npm ci` and `npm run build`. scripts/build-photo-extension.mjs writes `exif.js` and the two zips to dist/photo-info-extension/: `stayfile-photo-info-<version>.zip` for Chrome and `stayfile-photo-info-<version>-firefox.zip` for Firefox. Only the manifest differs between them. `npm test` checks both, lints the Firefox zip and runs the page in real Chrome.

## License

MIT. See LICENSE at the repository root.
