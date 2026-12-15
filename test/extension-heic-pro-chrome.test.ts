// Loads a copy of extension-heic/ with Pro switched on in real Chrome: the Pro section shows, a saved key unlocks the
// options, a big photo shrinks to the chosen longest side, and a converted photo still downloads.
import { describe, test, expect, beforeAll, afterAll } from 'vitest';
import { cpSync, existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import puppeteer, { type Browser, type Page } from 'puppeteer-core';

const CHROME = '/usr/bin/google-chrome';
const ready = existsSync(CHROME) && existsSync(resolve('extension-heic', 'vendor', 'libheif-bundle.js'));

describe.skipIf(!ready)('HEIC to JPG Pro in real Chrome', () => {
  let browser: Browser;
  let page: Page;
  let id = '';

  beforeAll(async () => {
    const ext = mkdtempSync(join(tmpdir(), 'stayfile-heic-pro-'));
    cpSync(resolve('extension-heic'), ext, { recursive: true });
    const flag = join(ext, 'pro.js');
    writeFileSync(flag, readFileSync(flag, 'utf8').replace('PRO_ENABLED = false', 'PRO_ENABLED = true'));
    browser = await puppeteer.launch({ executablePath: CHROME, headless: true, pipe: true, enableExtensions: [ext], args: ['--no-sandbox', '--disable-dev-shm-usage'] });
    const target = await browser.waitForTarget((t) => t.type() === 'service_worker' && t.url().endsWith('/background.js'), { timeout: 15000 });
    id = new URL(target.url()).host;
    page = await browser.newPage();
  }, 60000);

  afterAll(async () => {
    await browser?.close();
  });

  test('shows the Pro section with the buy link, options locked until a key is accepted', async () => {
    await page.goto(`chrome-extension://${id}/convert.html`);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForFunction(() => !document.getElementById('pro')!.hidden);
    expect(await page.$eval('#buy', (a) => (a as HTMLAnchorElement).href)).toContain('https://buy.polar.sh/');
    expect(await page.$eval('#proOptions', (e) => (e as HTMLElement).hidden)).toBe(true);
  });

  test('a saved accepted key shows the options', async () => {
    await page.evaluate(() => localStorage.setItem('stayfile-pro', JSON.stringify({ ok: true, key: 'TEST', activationId: 'a1' })));
    await page.reload();
    await page.waitForFunction(() => !document.getElementById('pro')!.hidden);
    expect(await page.$eval('#proOptions', (e) => (e as HTMLElement).hidden)).toBe(false);
    expect(await page.$eval('#proLocked', (e) => (e as HTMLElement).hidden)).toBe(true);
  });

  test('a 3000 by 2000 photo saved at longest side 1024 comes out 1024 by 683', async () => {
    // A string, not a function: vitest rewrites import() inside test functions, and the page has no such helper.
    const size = await page.evaluate(`(async () => {
      const { encode } = await import('./heic.js');
      const px = { data: new Uint8ClampedArray(3000 * 2000 * 4).fill(200), width: 3000, height: 2000 };
      const bmp = await createImageBitmap(await encode(px, 'image/jpeg', 0.9, 1024));
      return [bmp.width, bmp.height];
    })()`);
    expect(size).toEqual([1024, 683]);
  });

  test('with Pro on and the options set, a HEIC without a date still converts under its own name', async () => {
    await page.select('#maxSide', '1024');
    await page.$eval('#byDate', (e) => ((e as HTMLInputElement).checked = true));
    const input = await page.$('#file');
    await input!.uploadFile(resolve('test/fixtures/sample.heic'));
    await page.waitForFunction(() => document.querySelectorAll('#results li').length === 1, { timeout: 30000 });
    expect(await page.$eval('#results li', (li) => li.textContent)).toMatch(/^sample\.jpg/);
  }, 40000);
});
