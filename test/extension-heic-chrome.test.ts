// Loads extension-heic/ unpacked in real Chrome and converts a real HEIC photo on the converter page.
import { describe, test, expect, beforeAll, afterAll } from 'vitest';
import { copyFileSync, existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { unzipSync } from 'fflate';
import puppeteer, { type Browser } from 'puppeteer-core';

const CHROME = '/usr/bin/google-chrome';
const EXT = resolve('extension-heic');
const ready = existsSync(CHROME) && existsSync(join(EXT, 'vendor', 'libheif-bundle.js'));

describe.skipIf(!ready)('HEIC extension in real Chrome', () => {
  let browser: Browser;
  let id = '';
  let downloads = '';

  beforeAll(async () => {
    browser = await puppeteer.launch({
      executablePath: CHROME,
      headless: true,
      pipe: true,
      enableExtensions: [EXT],
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    });
    const target = await browser.waitForTarget(
      (t) => t.type() === 'service_worker' && t.url().endsWith('/background.js'),
      { timeout: 15000 },
    );
    id = new URL(target.url()).host;
    downloads = mkdtempSync(join(tmpdir(), 'stayfile-heic-dl-'));
    const cdp = await browser.target().createCDPSession();
    await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: downloads });
  }, 60000);

  afterAll(async () => {
    await browser?.close();
  });

  async function convert(format: string) {
    const page = await browser.newPage();
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(`chrome-extension://${id}/convert.html`);
    await page.select('#format', format);
    const input = await page.$('#file');
    await input!.uploadFile(resolve('test/fixtures/sample.heic'));
    await page.waitForSelector('#results a[download]', { timeout: 30000 });
    const result = await page.evaluate(async () => {
      const a = document.querySelector('#results a[download]') as HTMLAnchorElement;
      const res = await fetch(a.href);
      const blob = await res.blob();
      const bytes = new Uint8Array(await blob.arrayBuffer());
      const bmp = await createImageBitmap(blob);
      return {
        name: a.download,
        head: Array.from(bytes.slice(0, 4)),
        text: new TextDecoder('latin1').decode(bytes.slice(0, 300)),
        width: bmp.width,
        height: bmp.height,
      };
    });
    await page.close();
    return { ...result, errors };
  }

  test('turns a HEIC photo into a JPG without photo data', async () => {
    const r = await convert('jpg');
    expect(r.name).toBe('sample.jpg');
    expect(r.head.slice(0, 3)).toEqual([255, 216, 255]);
    expect(r.width).toBe(64);
    expect(r.height).toBe(48);
    expect(r.text.includes('Exif')).toBe(false);
    expect(r.errors).toEqual([]);
  }, 60000);

  test('shows a preview of each converted photo', async () => {
    const page = await browser.newPage();
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(`chrome-extension://${id}/convert.html`);
    await page.select('#format', 'jpg');
    const input = await page.$('#file');
    await input!.uploadFile(resolve('test/fixtures/sample.heic'));
    await page.waitForSelector('#results a[download]', { timeout: 30000 });
    await page.waitForFunction(() => {
      const img = document.querySelector('#results li img') as HTMLImageElement | null;
      return Boolean(img && img.complete && img.naturalWidth > 0);
    }, { timeout: 30000 });
    const preview = await page.evaluate(() => {
      const imgs = document.querySelectorAll('#results li img');
      const img = imgs[0] as HTMLImageElement;
      return { count: imgs.length, naturalWidth: img.naturalWidth, alt: img.getAttribute('alt'), height: img.getAttribute('height') };
    });
    expect(preview.count).toBe(1);
    expect(preview.naturalWidth).toBe(64);
    expect(preview.alt).toBe('');
    expect(preview.height).toBe('48');
    expect(errors).toEqual([]);
    await page.close();
  }, 60000);

  test('turns a HEIC photo into a PNG', async () => {
    const r = await convert('png');
    expect(r.name).toBe('sample.png');
    expect(r.head).toEqual([137, 80, 78, 71]);
    expect(r.errors).toEqual([]);
  }, 60000);

  test('saves several photos as one zip', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'stayfile-heic-input-'));
    copyFileSync(resolve('test/fixtures/sample.heic'), join(dir, 'a.heic'));
    copyFileSync(resolve('test/fixtures/sample.heic'), join(dir, 'b.heic'));
    const page = await browser.newPage();
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(`chrome-extension://${id}/convert.html`);
    const input = await page.$('#file');
    await input!.uploadFile(join(dir, 'a.heic'), join(dir, 'b.heic'));
    await page.waitForFunction(() => document.querySelectorAll('#results a[download]').length === 2, { timeout: 30000 });
    expect(await page.evaluate(() => !(document.getElementById('all') as HTMLButtonElement).hidden)).toBe(true);
    const before = new Set(readdirSync(downloads));
    await page.click('#all');
    let zip = '';
    for (let i = 0; i < 40 && !zip; i++) {
      await new Promise((r) => setTimeout(r, 250));
      zip = readdirSync(downloads).find((f) => f === 'heic-photos.zip' && !before.has(f)) || '';
    }
    expect(zip).toBe('heic-photos.zip');
    const names = Object.keys(unzipSync(readFileSync(join(downloads, zip))));
    expect(names.sort()).toEqual(['a.jpg', 'b.jpg']);
    expect(errors).toEqual([]);
    await page.close();
  }, 60000);

  test('says when a file is not a HEIC photo', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'stayfile-heic-input-'));
    writeFileSync(join(dir, 'notes.txt'), 'hello');
    const page = await browser.newPage();
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(`chrome-extension://${id}/convert.html`);
    const input = await page.$('#file');
    await input!.uploadFile(join(dir, 'notes.txt'));
    await page.waitForSelector('#results li.err', { timeout: 30000 });
    const text = await page.$eval('#results li.err', (el) => el.textContent || '');
    expect(text).toContain('not a HEIC or HEIF photo');
    expect(errors).toEqual([]);
    await page.close();
  }, 60000);

  test('says when a HEIC file is damaged', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'stayfile-heic-input-'));
    writeFileSync(join(dir, 'broken.heic'), new Uint8Array(200));
    const page = await browser.newPage();
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(`chrome-extension://${id}/convert.html`);
    const input = await page.$('#file');
    await input!.uploadFile(join(dir, 'broken.heic'));
    await page.waitForSelector('#results li.err', { timeout: 30000 });
    const text = await page.$eval('#results li.err', (el) => el.textContent || '');
    expect(text).toContain('could not be read');
    expect(errors).toEqual([]);
    await page.close();
  }, 60000);
});
