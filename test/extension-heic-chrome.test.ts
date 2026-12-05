// Loads extension-heic/ unpacked in real Chrome and converts a real HEIC photo on the converter page.
import { describe, test, expect, beforeAll, afterAll } from 'vitest';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import puppeteer, { type Browser } from 'puppeteer-core';

const CHROME = '/usr/bin/google-chrome';
const EXT = resolve('extension-heic');
const ready = existsSync(CHROME) && existsSync(join(EXT, 'vendor', 'libheif-bundle.js'));

describe.skipIf(!ready)('HEIC extension in real Chrome', () => {
  let browser: Browser;
  let id = '';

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

  test('turns a HEIC photo into a PNG', async () => {
    const r = await convert('png');
    expect(r.name).toBe('sample.png');
    expect(r.head).toEqual([137, 80, 78, 71]);
    expect(r.errors).toEqual([]);
  }, 60000);
});
