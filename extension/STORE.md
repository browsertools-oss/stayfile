# Stayfile Image Saver: Chrome Web Store listing

Every field the dashboard asks for, copy-paste ready.

## Upload

Zip: dist/image-saver/stayfile-image-saver-0.1.0.zip after `npm run build`, or https://stayfile.app/image-saver/stayfile-image-saver-0.1.0.zip after the next deploy. Version in the zip: 0.1.0. Raise `version` in extension/manifest.json for every new upload.

## Owner check before upload

1. Open chrome://extensions, turn on Developer mode, click Load unpacked and pick the unzipped folder.
2. Right-click a photo on any news site and choose Save image as, then PNG.
3. Chrome asks once to allow access to site data. Click Allow.
4. The PNG appears in Downloads. Open it.
5. If the prompt never appears and the help page opens instead, tell the boss (the gesture rule in background.js).

## Name

Stayfile Image Saver. The manifest `name` is "Save Image as PNG, JPG or WebP: Stayfile", at 40 characters.

## Summary

Right-click any image and save it as PNG, JPG or WebP. Converted on your computer: no upload, no tracking. The manifest `description` is 106 characters, under the 132 limit.

## Category

Tools. If the dashboard has no Tools, pick the closest under Productivity.

## Language

English.

## Description

```
Right-click any image on a web page and save it as PNG, JPG or WebP.

Many sites now send pictures as WebP or AVIF, which some programs and upload forms still refuse. This extension adds one item to the right-click menu: Save image as, then PNG, JPG or WebP. The picture is converted on your computer and saved to your Downloads folder like any other download.

What it does
- Saves the image you right-clicked as PNG, JPG or WebP.
- Reads the images Chrome can show: WebP, AVIF, PNG, JPG, GIF and BMP. An animated GIF or WebP is saved as its first frame.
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
- Small promo tile: extension/store/promo-440x280.png (backlog 1, if made)

## Pro (not in 0.1.0)

Pro is built but switched off and its permissions are not in the manifest. When the owner has the Polar product and organization ID, the boss plans 0.2.0: Save every image on this page as a zip and a default format, $4 one time.
