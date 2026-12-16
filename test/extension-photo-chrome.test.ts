// Loads extension-photo/ unpacked in real Chrome, opens a photo with a location on the info page,
// and checks the table and the saved copy without the location.
import { describe, test, expect, beforeAll, afterAll } from 'vitest';
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import puppeteer, { type Browser, type Page } from 'puppeteer-core';

const CHROME = '/usr/bin/google-chrome';
const EXT = resolve('extension-photo');
const ready = existsSync(CHROME) && existsSync(join(EXT, 'exif.js')) && existsSync(join(EXT, 'icons', '128.png'));

const u16le = (n: number) => [n & 0xff, (n >> 8) & 0xff];
const u32le = (n: number) => [n & 0xff, (n >> 8) & 0xff, (n >> 16) & 0xff, (n >> 24) & 0xff];
const ascii = (s: string) => Array.from(s, (c) => c.charCodeAt(0)).concat(0);
const pad4 = (v: number[]) => { const o = v.slice(); while (o.length < 4) o.push(0); return o; };
const entry = (tag: number, type: number, count: number, value: number[]) => [...u16le(tag), ...u16le(type), ...u32le(count), ...pad4(value)];

// TIFF bytes with Make TestCam, date taken 2026:11:20 10:30:00 and GPS 37.775 N 122.4194 W.
function gpsTiff(): number[] {
  const make = ascii('TestCam');
  const date = ascii('2026:11:20 10:30:00');
  const IFD0_AT = 8, IFD0_SIZE = 2 + 3 * 12 + 4;
  const EXIF_AT = IFD0_AT + IFD0_SIZE, EXIF_SIZE = 2 + 12 + 4;
  const GPS_AT = EXIF_AT + EXIF_SIZE, GPS_SIZE = 2 + 4 * 12 + 4;
  const makeAt = GPS_AT + GPS_SIZE, dateAt = makeAt + make.length, latAt = dateAt + date.length, lonAt = latAt + 24;
  const ifd0 = [...u16le(3), ...entry(0x010f, 2, make.length, u32le(makeAt)), ...entry(0x8769, 4, 1, u32le(EXIF_AT)), ...entry(0x8825, 4, 1, u32le(GPS_AT)), ...u32le(0)];
  const exif = [...u16le(1), ...entry(0x9003, 2, date.length, u32le(dateAt)), ...u32le(0)];
  const gps = [...u16le(4), ...entry(1, 2, 2, [0x4e, 0]), ...entry(2, 5, 3, u32le(latAt)), ...entry(3, 2, 2, [0x57, 0]), ...entry(4, 5, 3, u32le(lonAt)), ...u32le(0)];
  const lat = [...u32le(37), ...u32le(1), ...u32le(46), ...u32le(1), ...u32le(30), ...u32le(1)];
  const lon = [...u32le(122), ...u32le(1), ...u32le(25), ...u32le(1), ...u32le(10), ...u32le(1)];
  return [0x49, 0x49, ...u16le(42), ...u32le(IFD0_AT), ...ifd0, ...exif, ...gps, ...make, ...date, ...lat, ...lon];
}

describe.skipIf(!ready)('Photo Info in real Chrome', () => {
  let browser: Browser;
  let id = '';
  let dir = '';

  beforeAll(async () => {
    browser = await puppeteer.launch({ executablePath: CHROME, headless: true, pipe: true, enableExtensions: [EXT], args: ['--no-sandbox', '--disable-dev-shm-usage'] });
    const target = await browser.waitForTarget((t) => t.type() === 'service_worker' && t.url().endsWith('/background.js'), { timeout: 15000 });
    id = new URL(target.url()).host;
    dir = mkdtempSync(join(tmpdir(), 'stayfile-photo-'));
    const cdp = await browser.target().createCDPSession();
    await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dir });
  }, 60000);
  afterAll(async () => { await browser?.close(); });

  // A real 64x48 JPG from Chrome's encoder, with the GPS Exif block put in after its start marker.
  async function photoWithLocation(page: Page): Promise<string> {
    const jpg: number[] = await page.evaluate(async () => {
      const c = new OffscreenCanvas(64, 48);
      const g = c.getContext('2d')!;
      g.fillStyle = '#3a7'; g.fillRect(0, 0, 64, 48);
      const b = await c.convertToBlob({ type: 'image/jpeg', quality: 0.9 });
      return Array.from(new Uint8Array(await b.arrayBuffer()));
    });
    const tiff = gpsTiff();
    const len = tiff.length + 8;
    const app1 = [0xff, 0xe1, len >> 8, len & 255, 0x45, 0x78, 0x69, 0x66, 0, 0, ...tiff];
    const file = join(dir, 'IMG_0042.jpg');
    writeFileSync(file, new Uint8Array([...jpg.slice(0, 2), ...app1, ...jpg.slice(2)]));
    return file;
  }

  test('shows date, camera, location and size, and saves a copy without the location', async () => {
    const page = await browser.newPage();
    await page.goto(`chrome-extension://${id}/info.html`);
    const file = await photoWithLocation(page);
    const input = await page.$('#file');
    await input!.uploadFile(file);
    await page.waitForSelector('#result:not([hidden])', { timeout: 10000 });
    const table = await page.$eval('#info', (t) => (t as HTMLElement).innerText);
    expect(table).toContain('2026-11-20 10:30:00');
    expect(table).toContain('TestCam');
    expect(table).toContain('Yes: 37.77500, -122.41944');
    expect(table).toContain('64 x 48 pixels');
    expect(await page.$eval('#status', (e) => e.textContent)).toBe('This photo holds a location.');
    expect(await page.$eval('#noLocation', (a) => (a as HTMLAnchorElement).download)).toBe('IMG_0042-no-location.jpg');
    await page.click('#noLocation');
    const saved = join(dir, 'IMG_0042-no-location.jpg');
    for (let i = 0; i < 50 && !existsSync(saved); i++) await new Promise((r) => setTimeout(r, 100));
    const bytes = readFileSync(saved);
    expect(bytes.includes(Buffer.from('TestCam'))).toBe(true);
    expect(bytes.includes(Buffer.from('2026:11:20 10:30:00'))).toBe(true);
    // The GPS block is gone: our test photo has the letters N and W only inside it, as "N\0" and "W\0" entries.
    const again = await browser.newPage();
    await again.goto(`chrome-extension://${id}/info.html`);
    await (await again.$('#file'))!.uploadFile(saved);
    await again.waitForSelector('#result:not([hidden])', { timeout: 10000 });
    expect(await again.$eval('#info', (t) => (t as HTMLElement).innerText)).toContain('None found');
    expect(await again.$eval('#status', (e) => e.textContent)).toBe('No location found in this photo.');
    expect(readdirSync(dir).length).toBeGreaterThanOrEqual(2);
  }, 60000);

  test('a HEIC file gets the convert-first message', async () => {
    const page = await browser.newPage();
    await page.goto(`chrome-extension://${id}/info.html`);
    const file = join(dir, 'x.heic');
    writeFileSync(file, new Uint8Array([0, 0, 0, 24, ...Array.from('ftypheic', (c) => c.charCodeAt(0)), 0, 0, 0, 0]));
    await (await page.$('#file'))!.uploadFile(file);
    await page.waitForFunction(() => document.getElementById('status')!.textContent!.startsWith('This is a HEIC photo'), { timeout: 10000 });
    expect(await page.$eval('#result', (e) => (e as HTMLElement).hidden)).toBe(true);
  }, 30000);

  test('the Pro section stays hidden while Pro is off', async () => {
    const page = await browser.newPage();
    await page.goto(`chrome-extension://${id}/info.html`);
    await page.waitForSelector('#drop');
    expect(await page.$eval('#pro', (e) => (e as HTMLElement).hidden)).toBe(true);
  }, 30000);

  test('a permission refusal shows the message, not an error', async () => {
    const page = await browser.newPage();
    await page.goto(`chrome-extension://${id}/info.html?reason=permission`);
    await page.waitForFunction(() => document.getElementById('status')!.textContent!.startsWith('Photo info needs your permission'), { timeout: 10000 });
  }, 30000);
});
