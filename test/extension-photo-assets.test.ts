// Makes the Photo Info store images in Chrome, only when the file is missing: two screenshots of the real
// info page (a photo with a location, then its copy without), one of the right-click menu, and the 440x280 tile.
import { describe, test, beforeAll, afterAll } from 'vitest';
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import puppeteer, { type Browser } from 'puppeteer-core';

const CHROME = '/usr/bin/google-chrome';
const EXT = resolve('extension-photo');
const STORE = join(EXT, 'store');
const SHOTS = [1, 2, 3].map((i) => join(STORE, `screenshot-${i}.png`)).concat(join(STORE, 'promo-440x280.png'));
const ready = existsSync(CHROME) && existsSync(join(EXT, 'exif.js'));

const u16le = (n: number) => [n & 0xff, (n >> 8) & 0xff];
const u32le = (n: number) => [n & 0xff, (n >> 8) & 0xff, (n >> 16) & 0xff, (n >> 24) & 0xff];
const ascii = (s: string) => Array.from(s, (c) => c.charCodeAt(0)).concat(0);
const pad4 = (v: number[]) => { const o = v.slice(); while (o.length < 4) o.push(0); return o; };
const entry = (tag: number, type: number, count: number, value: number[]) => [...u16le(tag), ...u16le(type), ...u32le(count), ...pad4(value)];

// Exif for the sample photo: Apple iPhone 15, taken 2026:07:14 15:32:10, at 48.8584 N 2.2945 E.
function sampleTiff(): number[] {
  const make = ascii('Apple'), model = ascii('iPhone 15'), date = ascii('2026:07:14 15:32:10');
  const IFD0_AT = 8, IFD0_SIZE = 2 + 4 * 12 + 4;
  const EXIF_AT = IFD0_AT + IFD0_SIZE, EXIF_SIZE = 2 + 12 + 4;
  const GPS_AT = EXIF_AT + EXIF_SIZE, GPS_SIZE = 2 + 4 * 12 + 4;
  const makeAt = GPS_AT + GPS_SIZE, modelAt = makeAt + make.length, dateAt = modelAt + model.length + 1, latAt = dateAt + date.length + 1, lonAt = latAt + 24;
  const ifd0 = [...u16le(4), ...entry(0x010f, 2, make.length, u32le(makeAt)), ...entry(0x0110, 2, model.length, u32le(modelAt)),
    ...entry(0x8769, 4, 1, u32le(EXIF_AT)), ...entry(0x8825, 4, 1, u32le(GPS_AT)), ...u32le(0)];
  const exif = [...u16le(1), ...entry(0x9003, 2, date.length, u32le(dateAt)), ...u32le(0)];
  const gps = [...u16le(4), ...entry(1, 2, 2, [0x4e, 0]), ...entry(2, 5, 3, u32le(latAt)), ...entry(3, 2, 2, [0x45, 0]), ...entry(4, 5, 3, u32le(lonAt)), ...u32le(0)];
  const lat = [...u32le(48), ...u32le(1), ...u32le(51), ...u32le(1), ...u32le(3024), ...u32le(100)];
  const lon = [...u32le(2), ...u32le(1), ...u32le(17), ...u32le(1), ...u32le(4020), ...u32le(100)];
  return [0x49, 0x49, ...u16le(42), ...u32le(IFD0_AT), ...ifd0, ...exif, ...gps, ...make, ...model, 0, ...date, 0, ...lat, ...lon];
}

describe.skipIf(!ready)('Photo Info store images', () => {
  let browser: Browser;
  let id = '';
  let dir = '';
  beforeAll(async () => {
    browser = await puppeteer.launch({ executablePath: CHROME, headless: true, pipe: true, enableExtensions: [EXT], args: ['--no-sandbox', '--disable-dev-shm-usage'] });
    const target = await browser.waitForTarget((t) => t.type() === 'service_worker' && t.url().endsWith('/background.js'), { timeout: 15000 });
    id = new URL(target.url()).host;
    dir = mkdtempSync(join(tmpdir(), 'stayfile-photo-shots-'));
    const cdp = await browser.target().createCDPSession();
    await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dir });
  }, 60000);
  afterAll(async () => { await browser?.close(); });

  test('screenshots 1 and 2: the info page before and after', async () => {
    if (existsSync(SHOTS[0]) && existsSync(SHOTS[1])) return;
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.goto(`chrome-extension://${id}/info.html`);
    const jpg: number[] = await page.evaluate(async () => {
      const c = new OffscreenCanvas(4032, 3024);
      const g = c.getContext('2d')!;
      const sky = g.createLinearGradient(0, 0, 0, 3024);
      sky.addColorStop(0, '#9cc9e8'); sky.addColorStop(1, '#e9d8b4');
      g.fillStyle = sky; g.fillRect(0, 0, 4032, 3024);
      const b = await c.convertToBlob({ type: 'image/jpeg', quality: 0.8 });
      return Array.from(new Uint8Array(await b.arrayBuffer()));
    });
    const tiff = sampleTiff();
    const len = tiff.length + 8;
    const file = join(dir, 'IMG_2041.jpg');
    writeFileSync(file, new Uint8Array([...jpg.slice(0, 2), 0xff, 0xe1, len >> 8, len & 255, 0x45, 0x78, 0x69, 0x66, 0, 0, ...tiff, ...jpg.slice(2)]));
    await (await page.$('#file'))!.uploadFile(file);
    await page.waitForSelector('#result:not([hidden])', { timeout: 10000 });
    await page.screenshot({ path: SHOTS[0] });
    await page.click('#noLocation');
    const saved = join(dir, 'IMG_2041-no-location.jpg');
    for (let i = 0; i < 50 && !existsSync(saved); i++) await new Promise((r) => setTimeout(r, 100));
    await page.reload();
    await (await page.$('#file'))!.uploadFile(saved);
    await page.waitForSelector('#result:not([hidden])', { timeout: 10000 });
    await page.screenshot({ path: SHOTS[1] });
    await page.close();
  }, 60000);

  test('screenshot 3 (right-click menu) and the 440x280 tile', async () => {
    for (const [i, html] of [[2, 'shot-3.html'], [3, 'promo.html']] as const) {
      if (existsSync(SHOTS[i])) continue;
      const page = await browser.newPage();
      await page.setViewport(i === 3 ? { width: 440, height: 280 } : { width: 1280, height: 800 });
      await page.goto(pathToFileURL(join(STORE, html)).href);
      await page.screenshot({ path: SHOTS[i] });
      await page.close();
    }
  }, 60000);
});
