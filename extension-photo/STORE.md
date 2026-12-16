# Stayfile Photo Info: store listing

Everything the owner pastes into Firefox Add-ons and the Chrome Web Store for Stayfile Photo Info 0.1.0. Firefox first. Never write a store URL on the site until the boss confirms the listing is public. Never name another add-on or extension in any of this text. Don't add a list of formats or keywords: Chrome rejected the image saver on 12-10-2026 for a repeated format list.

## Upload

After `npm run build` the zips are dist/photo-info-extension/stayfile-photo-info-0.1.0-firefox.zip (Firefox) and dist/photo-info-extension/stayfile-photo-info-0.1.0.zip (Chrome). After the next deploy they are also at https://stayfile.app/photo-info-extension/stayfile-photo-info-0.1.0-firefox.zip and https://stayfile.app/photo-info-extension/stayfile-photo-info-0.1.0.zip . Never upload the Firefox zip to Chrome or the Chrome zip to Firefox.

## Owner check before upload

1. Firefox: open about:debugging, click This Firefox, click Load Temporary Add-on and pick the -firefox zip. (Chrome: chrome://extensions, Developer mode, drag the Chrome zip in.)
2. Click the toolbar button. On the page that opens, pick a JPG photo taken with your phone with location on. The table shows the date taken, the camera and "Location: Yes" with coordinates.
3. Click "Save a copy without the location" and open the saved copy the same way. Location says "None found"; the date taken and the camera are still there.
4. Right-click an image on any web page and choose "Photo info and location". Allow the site when the browser asks. The page opens with that image's details. Many sites remove photo details when they publish an image, so "Not recorded" is a normal answer there.

## Name

Exif Info and Location Remover: Stayfile (from the manifest, 40 characters; Firefox allows 45)

## Summary

See when and where a photo was taken, and save a copy without the location. On your computer: no upload, no tracking.

(117 characters. Firefox "Summary" and Chrome "short description" both take it as it is.)

## Description

```
See a photo's Exif info: the date it was taken, the camera, its size, and whether it holds a location. Then save a copy without the location in one click.

How to use it
- Right-click an image on a web page and choose "Photo info and location".
- Or click the toolbar button and open a photo from your computer.

What you get
- The date taken, the camera make and model, the size in pixels and the file size.
- The location, when the photo has one, as coordinates.
- Save a copy without the location: the date taken, the camera and the rotation stay; the location and everything else go.
- Save a copy with no metadata at all.
The picture itself is copied as it is, not compressed again, so it loses no quality.

Private by design
- It works on your computer. Photos you open from your computer never leave it.
- It collects no data: no analytics, no account, no tracking.
- It asks for no site access when you install it. The first time you right-click an image on a site, your browser asks whether Photo Info may read images from that one site.
- Open source (MIT): https://github.com/browsertools-oss/stayfile/tree/main/extension-photo

It reads JPG and PNG photos. Convert iPhone HEIC photos to JPG first.
```

## Firefox Add-ons

In the Firefox Add-on Developer Hub, choose Submit a New Add-on, then "On this site", and upload the -firefox zip. Compatibility: Firefox only; leave Firefox for Android unticked.

Source code question: answer No. Every file is hand-written, unminified JavaScript. exif.js is made at build time from src/lib/exif.ts by removing the TypeScript types only (Node's stripTypeScriptTypes keeps every line in place); the reviewer notes say so.

Describe the add-on:
- Name: comes from the manifest.
- Add-on URL: stayfile-photo-info (so the listing is https://addons.mozilla.org/firefox/addon/stayfile-photo-info/ )
- Summary: the text in "## Summary" above.
- Description: the text in "## Description" above, as it is.
- Categories: Photos, Music & Videos.
- Support website: https://stayfile.app/contact/
- Homepage: https://stayfile.app/photo-info-extension/
- License: MIT
- Privacy policy: not needed, it collects nothing. If the form asks, paste the text of https://stayfile.app/photo-info-extension/privacy/
- Data collection: the manifest says none.

Notes to reviewer:
```
Stayfile Photo Info reads the Exif and other metadata of a JPG or PNG photo and saves copies without the location or without any metadata, on the user's computer. Permissions: contextMenus adds one item, "Photo info and location", to the right-click menu of images. No host permissions are granted at install; <all_urls> is listed only under optional_host_permissions, and the add-on requests one origin at a time (the origin of the image the user right-clicked, as https://host/*) from the menu click, only to download that image so its metadata can be read. No data is collected or sent anywhere, and no code is loaded from the internet. All files are hand-written, unminified JavaScript. exif.js is generated at build time from src/lib/exif.ts in https://github.com/browsertools-oss/stayfile by Node's module.stripTypeScriptTypes, which removes the type annotations and keeps every line in place. Build steps: Node 24, npm ci, npm run build; the zip is dist/photo-info-extension/stayfile-photo-info-0.1.0-firefox.zip. Full steps in extension-photo/README.md.
```

Images (Edit Product Page, after the first upload): screenshots extension-photo/store/screenshot-1.png to screenshot-3.png, in that order. The icon comes from the zip.

## Chrome Web Store

Upload the Chrome zip (not the -firefox one) from the developer dashboard with New item.

- Name and summary: from the manifest.
- Description: the text in "## Description" above, as it is.
- Category: Photos.
- Language: English.

Single purpose:
```
Shows the date taken, camera, size and location stored in a photo, and saves a copy of the photo without the location or without any metadata, on the user's computer.
```

Permission justifications:
- contextMenus: `Adds one item, "Photo info and location", to the right-click menu of images, so the user can open the details of that image.`
- Host permissions (optional, asked at use): `Not granted at install. When the user picks the menu item on an image, the extension asks for access to that image's site only, to download that one image so its metadata can be read on the user's computer. Nothing is sent anywhere.`
- Remote code: No, I am not using remote code.

Data usage: tick none of the data types. Certify all three statements: the data is not sold to third parties, not used for unrelated purposes, and not used for creditworthiness or lending.

Links:
- Website: https://stayfile.app/photo-info-extension/
- Privacy policy: https://stayfile.app/photo-info-extension/privacy/
- Support: https://stayfile.app/contact/

Images:
- Store icon: extension-photo/icons/128.png
- Screenshots: extension-photo/store/screenshot-1.png to screenshot-3.png (1280x800), in that order
- Small promo tile: extension-photo/store/promo-440x280.png
