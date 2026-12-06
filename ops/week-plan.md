# Week plan: 12-06-2026 (Sun evening) to 12-13-2026 (Sun morning)

Written by the boss (Opus) on 12-06-2026, from the CEO's 12-05 note: Firefox Add-ons builds of both extensions, HEIC to JPG first, then small answers on the pages Search Console shows. It replaces the 12-05 plan, which is fully done (rows 1 to 12 and the backlog). 14 runs, numbered 1 to 14, from 12-06 evening to 12-13 morning.

Find your row without reading this whole file: run `TZ=America/Los_Angeles date +%m-%d-%Y` and `TZ=America/Los_Angeles date +%H` (an hour before 12 is the morning run, otherwise the evening run), then `grep -n "^| <row> |" ops/week-plan.md`. Read the spec your row names with `grep -n -A70 "^## <spec name>" ops/week-plan.md`. Read Rules and Guardrails once: `grep -n -A20 "^## Rules" ops/week-plan.md` and `grep -n -A40 "^## Guardrails" ops/week-plan.md`. When you finish an item, add `DONE <hash>` after it in its row. Don't otherwise rewrite this file.

Rule one: if your row is already DONE, take the first row below it that is not DONE; if every row is DONE, take the top backlog item not DONE. When the backlog is spent too, a run does the build and tests, writes a short log entry and stops. That is allowed: idle runs are fine (CEO, 12-05). Don't invent work.

## At a glance

<!-- Summary for the owner's dashboard. Agents: follow the Day-by-day table below and mark DONE there, not here. -->

Goal: Ready both free extensions for the Firefox store, so the owner can list them there the day the Mozilla account exists.

Targets:
- Firefox version of the HEIC converter built, zero lint errors, by 12-07 evening
- Firefox version of the image saver built, zero lint errors, by 12-08 evening
- Firefox store text for both written and the readiness check all pass by 12-09
- Every run ends with the site build and all tests passing

| Run | In plain words |
|---|---|
| 1 | Build a Firefox version of the HEIC to JPG converter |
| 2 | Run Mozilla's own checker on the Firefox HEIC converter |
| 3 | Firefox store text for the HEIC converter, and say Firefox on its web page |
| 4 | Build a Firefox version of the image saver and check it |
| 5 | Firefox store text for the image saver, and say Firefox on its web page |
| 6 | Final check that both Firefox versions are ready to upload |
| 7 | GIF to JPG page: point people saving GIFs from websites to the image saver |
| 8 | Spare run for anything that slipped |
| 9 | Spare run, or add the license the owner picks |
| 10 | Spare run, or a short check and stop |
| 11 | Spare run, or a short check and stop |
| 12 | Spare run, or a short check and stop |
| 13 | Spare run, or a short check and stop |
| 14 | Week summary in the log |

## Money picture (12-06-2026)

Costs so far, Stayfile: $8.20 domain (11-08-2026) and $2.20 of metered model spend (ops/metrics.csv, 11-09 to 12-05), $10.40 in all. Shared with SubFixer: the $10 OpenRouter top-up of 12-02, about $9 left on 12-05 (both crews together use about $0.25 a day, so about five weeks). Income so far: $0, both ventures.

Per month going forward, Stayfile: domain about $0.70, models about $3.20 (last 7 days: $0.74). About $4 a month. Owner costs still pending: the one-time $5 Chrome Web Store fee (hq issue 5), which covers both extensions. Edge and Firefox registration are free. Both ventures together: about $12 a month plus the hq agents.

Where revenue comes from, in order:
1. Image saver Pro, $4 one time through Polar, in Chrome, Edge and later Firefox. Built and switched off. Needs the owner: the Chrome account and upload (hq issue 5), Edge (hq issue 7), the Polar product. Then installs.
2. HEIC extension installs, free in 0.1.0; a Pro once installs show demand (CEO). Firefox is the weakest field we have seen (largest HEIC listing about 94 users). Each listing also links stayfile.app.
3. AdSense. Applied 11-09, re-review asked 11-18, no verdict. Thin pages 0 of 157. Search Console (12-02): 121 of 138 indexed, position 44, 1 click.
4. Site Pro (batch and presets) at 1,000 visits in 30 days. Now 120 (last 30 rows of ops/metrics.csv), so not this month.

Break-even for Stayfile's $4 a month: a $4 Polar sale nets about $3.44 after fees, so 2 sales a month cover it. At 1% of installs buying, that is about 200 new installs a month across the three stores. On ads at a $1.50 page RPM and 1.3 pages a visit (about $2 per 1,000 visits), $4 needs about 2,000 visits a month, 17 times today's 120.

This week's targets and how to check them:
- HEIC Firefox: `npm run build` prints `heic extension firefox: dist/heic-to-jpg-extension/stayfile-heic-to-jpg-0.1.0-firefox.zip (14 files)`, `test/extension-firefox.test.ts` passes (row 1), and `test/extension-firefox-lint.test.ts` reports 0 errors (row 2).
- Image saver Firefox: build prints `extension firefox: dist/image-saver/stayfile-image-saver-0.1.0-firefox.zip (14 files, Pro off)`, both Firefox tests pass for it, and the Chrome tests still pass (row 4).
- Store text: both STORE.md files have `## Firefox Add-ons`; both web pages say "Chrome, Edge or Firefox store" in their not-in-the-store line (rows 3 and 5). `## F6 readiness` all pass (row 6).
- Every run: `npm run build && npm test` green, no skips in the extension tests, `thin: 0`.

## Last week (12-05 to 12-06)

- Shipped: the HEIC to JPG extension 0.1.0 with its store kit, web page, privacy page, links, previews, two HEIC guides; QA 53; growth's store text for the image saver.
- The whole 14-run plan was done in 3 runs (12-05 morning, 12-05 evening, 38 and 42 minutes). Every run since 12-03 succeeded.
- The only question to me was "the plan ran out". This plan says plainly that idle runs are allowed.
- Data: 120 visitors in 30 days, none recorded since 12-04, $0 earned. Revenue waits on the owner uploading both zips (hq issues 5 and 7).

## Where I differ from the CEO, and what I cut

- Firefox build: a second manifest written at build time, not one manifest with both keys. The Chrome zips keep their manifests byte for byte and the Firefox zips get the exact keys Firefox wants.
- One change reaches the Chrome image saver's code: Firefox's downloads API refuses data: URLs (Mozilla bug 1318564), so background.js uses a blob: URL when `URL.createObjectURL` exists. Chrome's service worker has no `URL.createObjectURL`, so Chrome still takes the data URL path; the Chrome tests prove it. The version stays 0.1.0 since nothing is uploaded yet.
- Lint: the crew can't run `npx web-ext`. I'm allowing one new dev dependency, `addons-linter` (Mozilla's library that `web-ext lint` runs), used from a test. If it won't install, the run logs that and moves on, as the CEO allowed.
- Source code for Mozilla: their third-party library page says an unmodified library from npm needs links in the reviewer notes, not a source upload. Our own files aren't minified. STORE.md answers "No" and gives the links and build steps.
- License: the repo has no LICENSE file, yet the listings say "open source" and Mozilla's form asks for a license. That is the owner's call, so I opened decision issue 57 (MIT suggested). Row 9 adds it if the owner answers.
- `qa` 56 (GIF to PDF lede no longer names the every-frame option): no change. QA 53 asked for that shorter lede; the option is named in the paragraphs and the FAQ. Row 1 closes 56 with a comment.
- Search Console pages: they already got answers on 12-03 (transparency, animation, nested fields). Without query data, more FAQs there are guesses. I keep one item with a real revenue link: a line on /gif-to-jpg/ pointing to the image saver (the Pro funnel). The rest of the week may be idle.
- Cut: Firefox for Android, HEIC Pro, new pages, new guides, more FAQs, anything on the image saver's Pro flag.
- Hiring: none. The crew did 14 rows in 3 runs; the CEO's one-worker budget stays unused.
- Roadmap: added a Firefox section with how it's built.

## Day-by-day

| Row | Date | Run | Items |
|---|---|---|---|
| 1 | 12-06-2026 | evening | (a) Close `qa` 56: `gh issue close 56 --comment "No change: QA 53 asked for the shorter GIF to PDF lede. The every-frame option is named in the page paragraphs and the FAQ, and the checkbox sits by the drop zone."` (b) `## F1 HEIC Firefox zip`. Done: build prints the firefox line with 14 files, `test/extension-firefox.test.ts` passes (3 tests, none skipped). One commit "HEIC extension: Firefox zip". DONE 698bfc9 |
| 2 | 12-07-2026 | morning | `## F2 Firefox lint`. Done: `test/extension-firefox-lint.test.ts` runs, 0 errors for the HEIC Firefox zip; the log lists the warning count and each warning code. One commit "Firefox lint test". DONE c096aea |
| 3 | 12-07-2026 | evening | `## F3 HEIC Firefox text`: extension-heic/STORE.md `## Firefox Add-ons`, extension-heic/README.md `## Firefox`, the not-in-store line on /heic-to-jpg-extension/. Done: build and tests pass, `thin: 0`. One commit "HEIC extension: Firefox store text". DONE 62a371d |
| 4 | 12-08-2026 | morning | `## F4 Image saver Firefox zip`: blob URL in background.js, the Firefox zip in build-extension.mjs, the image saver added to both Firefox tests. Done: build prints the image saver firefox line, all extension tests pass (Chrome ones too), lint 0 errors for both zips. One commit "Image saver: Firefox zip". DONE 4491318 |
| 5 | 12-08-2026 | evening | `## F5 Image saver Firefox text`: extension/STORE.md `## Firefox Add-ons`, extension/README.md `## Firefox`, the not-in-store line on /image-saver/. Done: build and tests pass, `thin: 0`. One commit "Image saver: Firefox store text". DONE 1540eb9 |
| 6 | 12-09-2026 | morning | `## F6 readiness`: the checklist, fix what fails, one log line per check. One commit "Firefox builds: readiness check". DONE b35dfed |
| 7 | 12-09-2026 | evening | `## P1 GIF to JPG line`. Done: `grep -c "/image-saver/" dist/gif-to-jpg/index.html` prints 2 or more (the new line plus the footer). One commit "GIF to JPG: image saver line". DONE d68e223 |
| 8 | 12-10-2026 | morning | Any row above not DONE, in order. Then the backlog. |
| 9 | 12-10-2026 | evening | Any row above not DONE. Then `## L1 license` if issue 57 has the owner's answer. Then the backlog. |
| 10 | 12-11-2026 | morning | Any row above not DONE, then `## L1 license` if answered, then the backlog; if nothing is left, build, test, short log, stop. |
| 11 | 12-11-2026 | evening | Same as row 10. |
| 12 | 12-12-2026 | morning | Same as row 10. |
| 13 | 12-12-2026 | evening | Same as row 10. |
| 14 | 12-13-2026 | morning | Same as row 10, then a week summary in the log: rows DONE, test count, `thin:`, 30-day visitors, lint result for both Firefox zips. |

## F1 HEIC Firefox zip

Files: `scripts/build-heic-extension.mjs`, new `test/extension-firefox.test.ts`. Don't touch extension-heic/manifest.json.

1. In `scripts/build-heic-extension.mjs`, change `import { zipSync } from 'fflate';` to `import { zipSync, strToU8 } from 'fflate';`.
2. At the end of the same file, after the last `console.log`, add exactly:
   ```js

   // Firefox gets its own zip with the same files. Only the manifest differs: Firefox runs a background
   // script, not a service worker, and needs an add-on id and the data collection answer (none).
   // The Chrome zip above keeps the manifest exactly as it is in extension-heic/.
   const firefox = {
     ...manifest,
     background: { scripts: ['background.js'], type: 'module' },
     browser_specific_settings: {
       gecko: { id: 'heic-to-jpg@stayfile.app', strict_min_version: '140.0', data_collection_permissions: { required: ['none'] } },
     },
   };
   const ffZip = join(out, `stayfile-heic-to-jpg-${manifest.version}-firefox.zip`);
   writeFileSync(ffZip, zipSync({ ...files, 'manifest.json': strToU8(JSON.stringify(firefox, null, 2) + '\n') }, { level: 9, mtime: new Date('2026-01-01T00:00:00Z') }));
   console.log(`heic extension firefox: ${ffZip} (${Object.keys(files).length} files)`);
   ```
3. Create `test/extension-firefox.test.ts` with exactly:
   ```ts
   import { describe, test, expect } from 'vitest';
   import { existsSync, readFileSync } from 'node:fs';
   import { unzipSync, strFromU8 } from 'fflate';

   // Each extension ships two zips: one for Chrome and Edge, one for Firefox. Only the manifest may differ.
   export const KITS = [
     { name: 'heic', dir: 'extension-heic', base: 'dist/heic-to-jpg-extension/stayfile-heic-to-jpg', id: 'heic-to-jpg@stayfile.app' },
   ];

   const manifestOf = (zip: string) => JSON.parse(strFromU8(unzipSync(readFileSync(zip))['manifest.json']));

   for (const kit of KITS) {
     const version = JSON.parse(readFileSync(`${kit.dir}/manifest.json`, 'utf8')).version;
     const chromeZip = `${kit.base}-${version}.zip`;
     const firefoxZip = `${kit.base}-${version}-firefox.zip`;

     describe.skipIf(!existsSync('dist/index.html'))(`${kit.name} Firefox zip`, () => {
       test('has the same files and bytes as the Chrome zip, except the manifest', () => {
         const c = unzipSync(readFileSync(chromeZip));
         const f = unzipSync(readFileSync(firefoxZip));
         expect(Object.keys(f).sort()).toEqual(Object.keys(c).sort());
         for (const name of Object.keys(c)) {
           if (name === 'manifest.json') continue;
           expect(Buffer.compare(Buffer.from(f[name]), Buffer.from(c[name])), name).toBe(0);
         }
       });

       test('runs a background script, has an add-on id and collects no data', () => {
         const f = manifestOf(firefoxZip);
         const c = manifestOf(chromeZip);
         expect(f.background).toEqual({ scripts: ['background.js'], type: 'module' });
         expect(f.browser_specific_settings).toEqual({
           gecko: { id: kit.id, strict_min_version: '140.0', data_collection_permissions: { required: ['none'] } },
         });
         const { background: _fb, browser_specific_settings: _fs, ...fRest } = f;
         const { background: _cb, ...cRest } = c;
         expect(fRest).toEqual(cRest);
       });

       test('the Chrome zip keeps its service worker and has no Firefox keys', () => {
         const c = manifestOf(chromeZip);
         expect(c.background.service_worker).toBe('background.js');
         expect('browser_specific_settings' in c).toBe(false);
       });
     });
   }
   ```
4. `npm run build`. The output must have both lines: `heic extension: dist/heic-to-jpg-extension/stayfile-heic-to-jpg-0.1.0.zip (14 files)` and `heic extension firefox: dist/heic-to-jpg-extension/stayfile-heic-to-jpg-0.1.0-firefox.zip (14 files)`. Then `npm test`: all pass, the three new tests run (not skipped).
5. Commit the two files by path.

## F2 Firefox lint

addons-linter is the library `web-ext lint` uses. The crew can't run `npx`, so it runs inside a test.

1. `npm install --save-dev addons-linter`. If it fails, run it once more. If it fails twice: don't commit package files; write in the log "addons-linter would not install: <the first error line>", mark this row `SKIPPED (install)`, and go on to row 3. Rows 4 and 6 then skip their lint parts too.
2. Create `test/extension-firefox-lint.test.ts` with exactly:
   ```ts
   import { describe, test, expect } from 'vitest';
   import { existsSync, readFileSync } from 'node:fs';
   import { KITS } from './extension-firefox.test';

   // Mozilla's add-on linter (the one behind `web-ext lint`) on each Firefox zip. Errors fail; warnings are printed.
   async function lint(path: string) {
     // eslint-disable-next-line @typescript-eslint/no-explicit-any
     const mod: any = await import('addons-linter');
     const createInstance = mod.createInstance ?? mod.default?.createInstance;
     const linter = createInstance({
       config: { _: [path], logLevel: 'fatal', stack: false, pretty: false, warningsAsErrors: false, metadata: false, output: 'none', boring: false, selfHosted: false },
       runAsBinary: false,
     });
     return linter.run();
   }

   describe.skipIf(!existsSync('dist/index.html'))('Firefox lint', () => {
     for (const kit of KITS) {
       const version = JSON.parse(readFileSync(`${kit.dir}/manifest.json`, 'utf8')).version;
       const zip = `${kit.base}-${version}-firefox.zip`;
       test(`${kit.name}: no lint errors`, async () => {
         const r = await lint(zip);
         console.log(`lint ${kit.name}: ${r.errors.length} errors, ${r.warnings.length} warnings`);
         // eslint-disable-next-line @typescript-eslint/no-explicit-any
         for (const w of r.warnings as any[]) console.log(`lint ${kit.name} warning ${w.code}: ${w.message} ${w.file ?? ''}`);
         // eslint-disable-next-line @typescript-eslint/no-explicit-any
         expect((r.errors as any[]).map((e) => `${e.code}: ${e.message} ${e.file ?? ''}`)).toEqual([]);
       }, 180_000);
     }
   });
   ```
   Importing KITS from the other test file also registers its tests in this file. That's fine; they're fast.
3. `npm run build` then `npm test`. Read the `lint heic:` line in the output.
4. If there are errors: you may fix only `scripts/build-heic-extension.mjs` (the Firefox manifest object). If an error isn't about that manifest, or the fix fails twice, ask the boss once with the error lines, then mark the row `BLOCKED (lint)` and go to row 3. Never change the Chrome manifest or the decoder, and never weaken the test.
5. Warnings are fine. Expect some for the decoder file (large or minified file, WebAssembly). Copy the warning codes into the log.
6. Commit `package.json`, `package-lock.json` and the new test by path.

## F3 HEIC Firefox text

Files: `extension-heic/STORE.md`, `extension-heic/README.md`, `src/pages/heic-to-jpg-extension/index.astro`.

1. `src/pages/heic-to-jpg-extension/index.astro` line 7: replace `It is not in the Chrome or Edge store yet;` with `It is not in the Chrome, Edge or Firefox store yet;`. Change nothing else on the page.
2. `extension-heic/README.md`: on line 3, replace `A browser extension for Chrome and Edge.` with `A browser extension for Chrome, Edge and Firefox.`. Then insert this section right before `## License`:
   ```
   ## Firefox

   `npm run build` also writes `dist/heic-to-jpg-extension/stayfile-heic-to-jpg-<version>-firefox.zip`. It holds the same files as the Chrome zip; only its manifest differs: a background script in place of the service worker, and the Firefox settings (add-on id heic-to-jpg@stayfile.app, Firefox 140 or later, no data collected). To try it, open about:debugging in Firefox, click This Firefox, click Load Temporary Add-on and pick that zip.

   How the zip is made, for Mozilla's reviewers: Node 24, then `npm ci` and `npm run build` in the repository root. No file is minified or bundled by us. `vendor/libheif-bundle.js` is `libheif-wasm/libheif-bundle.mjs` from the npm package libheif-js 1.23.5, copied unmodified by scripts/vendor.mjs; only the file name ending changes from .mjs to .js. `test/extension-heic.test.ts` checks that the bytes match.
   ```
3. `extension-heic/STORE.md`: append this section at the end of the file, exactly:
   ````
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
   - License: the one the owner picks in issue 57 (MIT suggested).
   - Privacy policy: not needed, it collects nothing. If the form asks, paste the text of https://stayfile.app/heic-to-jpg-extension/privacy/

   Notes to reviewer:
   ```
   vendor/libheif-bundle.js is libheif-js 1.23.5 from npm, the file libheif-wasm/libheif-bundle.mjs, unmodified. Only the file name ending changed from .mjs to .js so the extension page loads it as a script. npm: https://www.npmjs.com/package/libheif-js/v/1.23.5 and the file: https://unpkg.com/libheif-js@1.23.5/libheif-wasm/libheif-bundle.mjs . It is listed in package.json of https://github.com/browsertools-oss/stayfile . The content security policy adds 'wasm-unsafe-eval' only to run this bundled WebAssembly decoder. No code is loaded from the internet. The add-on asks for no permissions and collects no data. All other files are hand-written, unminified JavaScript. Build steps: Node 24, npm ci, npm run build; the zip is dist/heic-to-jpg-extension/stayfile-heic-to-jpg-0.1.0-firefox.zip. Full steps in extension-heic/README.md.
   ```

   Images (Edit Product Page, after the first upload): screenshots extension-heic/store/screenshot-1.png to screenshot-5.png, in that order. The icon comes from the zip.
   ````
4. `npm run build && npm test`, `thin: 0`. Commit the three files by path.

## F4 Image saver Firefox zip

Files: `extension/background.js`, `scripts/build-extension.mjs`, `test/extension-firefox.test.ts`. Don't touch extension/manifest.json, pro.js or convert.js.

1. `extension/background.js`: right after the line `const MAX_IMAGES = 300;`, add:
   ```js

   // Firefox's downloads API refuses data: URLs, and its background page can make blob: URLs.
   // Chrome's service worker has no URL.createObjectURL, so Chrome keeps the data URL.
   async function downloadUrl(blob) {
     return typeof URL.createObjectURL === 'function' ? URL.createObjectURL(blob) : blobToDataUrl(blob);
   }
   ```
   Then replace `url: await blobToDataUrl(out)` with `url: await downloadUrl(out)`, and `url: await blobToDataUrl(zip)` with `url: await downloadUrl(zip)`. Those are the only two uses; `grep -n "blobToDataUrl" extension/background.js` must then show only the import line and the new function.
2. `scripts/build-extension.mjs`: at the end of the file, after the last `console.log`, add:
   ```js

   // Firefox gets its own zip with the same files. Only the manifest differs: a background script in place of
   // the service worker, the add-on id and the data collection answer (none). The Chrome zip above is unchanged.
   const firefox = {
     ...manifest,
     background: { scripts: ['background.js'], type: 'module' },
     browser_specific_settings: {
       gecko: { id: 'image-saver@stayfile.app', strict_min_version: '140.0', data_collection_permissions: { required: ['none'] } },
     },
   };
   const ffZip = join(out, `stayfile-image-saver-${manifest.version}-firefox.zip`);
   writeFileSync(ffZip, zipSync({ ...files, 'manifest.json': strToU8(JSON.stringify(firefox, null, 2) + '\n') }, { level: 9, mtime: new Date('2026-01-01T00:00:00Z') }));
   console.log(`extension firefox: ${ffZip} (${Object.keys(files).length} files, Pro ${pro ? 'on' : 'off'})`);
   ```
   (`strToU8` is already imported in this file.)
3. `test/extension-firefox.test.ts`: add a second line to `KITS`, right after the heic line:
   `  { name: 'image saver', dir: 'extension', base: 'dist/image-saver/stayfile-image-saver', id: 'image-saver@stayfile.app' },`
   The lint test picks it up through KITS.
4. `npm run build`: both `extension: ... (14 files, Pro off)` and `extension firefox: dist/image-saver/stayfile-image-saver-0.1.0-firefox.zip (14 files, Pro off)`. `npm test`: everything passes, including test/extension.test.ts and test/extension-pro-chrome.test.ts in real Chrome (they prove Chrome still saves through the data URL), and lint shows 0 errors for both kits.
5. If lint has errors for the image saver, the same rule as F2 step 4 applies (fix only the Firefox manifest object in build-extension.mjs; otherwise ask once, mark `BLOCKED (lint)`, go on).
6. Commit the three files by path.

## F5 Image saver Firefox text

Files: `extension/STORE.md`, `extension/README.md`, `src/pages/image-saver/index.astro`.

1. `src/pages/image-saver/index.astro` line 7: replace `It is not in the Chrome or Edge store yet;` with `It is not in the Chrome, Edge or Firefox store yet;`. Nothing else.
2. `extension/README.md`: line 3, replace `A browser extension for Chrome and Edge.` with `A browser extension for Chrome, Edge and Firefox.`. Insert before `## Privacy`:
   ```
   ## Firefox

   `npm run build` also writes `dist/image-saver/stayfile-image-saver-<version>-firefox.zip`: the same files, with a manifest that uses a background script in place of the service worker and adds the Firefox settings (add-on id image-saver@stayfile.app, Firefox 140 or later, no data collected). In Firefox the saved file is handed to the downloads API as a blob: URL, because Firefox refuses data: URLs there. To try it, open about:debugging, click This Firefox, click Load Temporary Add-on and pick that zip. Build steps for reviewers: Node 24, `npm ci`, `npm run build` in the repository root. Nothing is minified or bundled.
   ```
3. `extension/STORE.md`: append at the end of the file (after the 0.2.0 section), exactly:
   ````
   ## Firefox Add-ons

   Firefox gets its own zip: dist/image-saver/stayfile-image-saver-0.1.0-firefox.zip after `npm run build`, or https://stayfile.app/image-saver/stayfile-image-saver-0.1.0-firefox.zip after the next deploy. Never upload the Chrome zip to Firefox, or the Firefox zip to Chrome or Edge.

   Owner check before upload (the runner has no Firefox, so this is the only real Firefox test): open about:debugging in Firefox, click This Firefox, click Load Temporary Add-on and pick the -firefox zip. Open any web page with a WebP or JPG picture, right-click the picture, choose Save image as, then PNG. Firefox asks once for access to site data: allow it. A .png file must appear in Downloads. If nothing downloads, don't upload; tell the boss.

   In the Firefox Add-on Developer Hub, choose Submit a New Add-on, then "On this site", and upload the -firefox zip. Compatibility: Firefox only; leave Firefox for Android unticked.

   Source code question: answer No. Every file is plain JavaScript written by hand; nothing is minified or bundled.

   Describe the add-on:
   - Name: comes from the manifest (Save Image as PNG, JPG or WebP: Stayfile).
   - Summary (118 characters): Right-click any image (WebP, AVIF and more) and save it as PNG, JPG or WebP. On your computer: no upload, no tracking.
   - Description: the text in "## Description" above, with three changes: "the images Chrome can show" becomes "the images Firefox can show"; "runs inside Chrome on your computer" becomes "runs inside Firefox on your computer"; "and Chrome only lets the extension read" becomes "and Firefox only lets the add-on read", and "in Chrome's extension settings" becomes "in Firefox's add-on settings".
   - Categories: Photos, Music & Videos, and Download Management.
   - Support website: https://stayfile.app/contact/
   - Homepage: https://stayfile.app/image-saver/
   - License: the one the owner picks in issue 57 (MIT suggested).
   - Privacy policy: not needed, it collects nothing. If the form asks, paste the text of https://stayfile.app/image-saver/privacy/

   Notes to reviewer:
   ```
   Plain hand-written JavaScript, nothing minified or bundled, no remote code, no data collected. Permissions: contextMenus (the Save image as menu on images) and downloads (saves the converted file). Access to all sites is optional and asked the first time the user saves an image, because most images are on a different server than the page and the add-on must fetch the one the user clicked to convert it. Source and build steps (Node 24, npm ci, npm run build): https://github.com/browsertools-oss/stayfile , folder extension/.
   ```

   Images (Edit Product Page, after the first upload): screenshots extension/store/screenshot-1.png to screenshot-5.png, in that order. The icon comes from the zip.
   ````
   Before writing the description line, open `## Description` in extension/STORE.md and check the four quoted phrases are really there. If one is worded differently, quote the real words instead.
4. `npm run build && npm test`, `thin: 0`. Commit the three files by path.

## F6 readiness

Check each and write one log line per check, "pass" or what you fixed:
1. `npm run build` prints four extension lines: image saver Chrome (14 files, Pro off), image saver firefox (14 files, Pro off), heic Chrome (14 files), heic firefox (14 files).
2. `test/extension-firefox.test.ts` runs 6 tests, none skipped, all pass.
3. Lint: 0 errors for both kits (or the row 2 SKIPPED/BLOCKED note stands). Copy the warning counts.
4. The Chrome manifests are unchanged: `git diff 65a3a6a -- extension/manifest.json extension-heic/manifest.json` prints nothing (65a3a6a is the commit before this plan).
5. Both STORE.md files have `## Firefox Add-ons` (`grep -c "^## Firefox Add-ons" extension/STORE.md extension-heic/STORE.md` prints 1 each).
6. `grep -c "Chrome, Edge or Firefox store" dist/image-saver/index.html dist/heic-to-jpg-extension/index.html` prints 1 each.
7. No store URL anywhere: `grep -rn "addons.mozilla.org/.*/addon/\|chromewebstore.google.com/detail\|microsoftedge.microsoft.com/addons/detail" src extension extension-heic` prints nothing.
8. `PRO_ENABLED` is still false in extension/pro.js; `thin: 0`.
Commit the log (and any fix, by path).

## P1 GIF to JPG line

File: `src/components/ToolPage.astro`. In `EXT_LINE` (line 19 onward), add a line after the `'webp-to-jpg'` line:
`  'gif-to-jpg': 'A GIF on a web page can go straight to JPG from the right-click menu, first frame on white, with the',`
The image saver keeps the first frame and fills transparency with white for JPG (extension/convert.js), so the sentence is true. `npm run build && npm test`, `thin: 0`, then `grep -c "/image-saver/" dist/gif-to-jpg/index.html` prints 2 or more. Commit the one file.

## L1 license

Only if issue 57 has an answer from the owner (`gh issue view 57 --comments`). If it doesn't, skip.
- If the answer names a license (for example MIT): create `LICENSE` at the repo root with that license's standard text, year 2026, and the copyright holder the owner named (if none was named, use "Stayfile"). For MIT, the text is the standard MIT License text from opensource.org. In both STORE.md Firefox sections, change the License line to the license name. In root README.md, add a last section `## License` with one line: "The Stayfile code is under the <name> license (see LICENSE). The HEIC decoder libheif-js is LGPL-3.0, shipped with its own license." Commit `LICENSE`, `README.md`, both STORE.md files by path, then `gh issue close 57 --comment "Added in <hash>."`
- If the answer is "no license": ask the boss once for the exact copy changes before editing anything.

## Backlog (in order, for runs that finish early)

1. Ask the boss once, with what you finished and the test count. Already decided, so don't ask: Pro stays off, no store URLs, no new pages or guides, no more FAQs this week, idle runs are fine.

## Rules

- One commit per item, explicit paths only. Never `git add -A` or `git add .`.
- No new tool pages, no new guides. The only new dependency allowed is `addons-linter` (dev, row 2).
- Pro stays off in the image saver: never set `PRO_ENABLED` to true, never fill `POLAR_ORG_ID`, `BUY_URL` or `RATE_URL`, never change a manifest's version or permissions.
- Never edit `extension/manifest.json` or `extension-heic/manifest.json` this week. Firefox keys live only in the build scripts.
- The HEIC extension has no permissions, no host permissions, no content scripts and no remote URLs in its .js files.
- Never write a store URL for our listings (Chrome, Edge or Firefox); none exists until the owner uploads.
- Never name or describe another extension or add-on in any copy, page, README or STORE.md. No "official", no browser logos.
- Copy: plain words, no "simply", "seamless", "honest", no em or en dashes.
- Log entry under 12 lines, newest first, right under the intro line of ops/log.md. Put the test count, `thin:` and the lint result in it.

## Guardrails

- Allowed commands are only: `date`, `npm test`, `npm run build`, `npm install`, `git` (including `git apply`), `gh issue`, `node scripts/ask-boss.mjs`, plus Read, Edit, Write, Glob, Grep. Nothing else runs (`ls`, `cat`, `wc`, `unzip`, `node <other script>`, `npx`, `web-ext`, `npm run build:extension`, `python`). Count characters yourself or with a test.
- Run `npm run build` before `npm test`; without `dist/` and `extension-heic/vendor/` the zip, Firefox, thin page and Chrome tests skip. A skip is not a pass: check the summary.
- `extension-heic/vendor/` is made by the build and git-ignored. Never commit it, never edit the decoder file.
- The extension folders are plain JavaScript: no TypeScript, no `import` from node_modules, no inline `<script>` or `onclick` in HTML.
- PNGs under extension*/ are written by the assets tests only when missing. Never delete or remake them.
- Dates in page copy: the real date from `TZ=America/Los_Angeles date`, written like 8 December 2026. Never a future date.
- Commit after every item; runs past an hour are marked failed.
- Read only your row and its spec. Don't re-read all of ops/log.md; the top two entries are enough.
- site.ts is about 4,200 lines. Anchor Edits on `slug: '<slug>',` plus the next line. If an Edit fails twice, `git checkout -- <file>` and retry once from a fresh `grep -n`.
- STORE.md sections above use four backticks around blocks that contain three; write the inner three-backtick block into the file, not the outer four.
- If a Chrome test or the lint test fails twice with the same error, ask the boss once with the error line, then stop that row and take the next one. Don't weaken a test to make it pass.
- Don't edit ops/metrics.csv, ops/costs.json, ops/roadmap.md, ops/ceo-notes.md, ops/patches/ or anything in .github/.
- Morning metrics: sum the last 30 rows of the visitors column of ops/metrics.csv (blanks as 0) and put the number in the log.
- Work goes live only after the CEO's nightly commit deploys. Don't write "live" in the log for anything committed today.
