// Makes the HEIC extension icons and store screenshots in Chrome, only when the file is missing.
import { describe, test, beforeAll, afterAll } from 'vitest';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import puppeteer, { type Browser } from 'puppeteer-core';

const CHROME = '/usr/bin/google-chrome';
const EXT = resolve('extension-heic');

describe.skipIf(!existsSync(CHROME))('extension images', () => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  }, 60000);
  afterAll(async () => { await browser?.close(); });

  test('icons', async () => {
    const svg = readFileSync(join(EXT, 'store', 'icon.svg'), 'utf8');
    mkdirSync(join(EXT, 'icons'), { recursive: true });
    for (const size of [16, 32, 48, 128]) {
      const file = join(EXT, 'icons', `${size}.png`);
      if (existsSync(file)) continue;
      // The store asks for 96 px of artwork inside the 128 px icon.
      const art = size === 128 ? 96 : size;
      const pad = (size - art) / 2;
      const page = await browser.newPage();
      await page.setViewport({ width: size, height: size });
      await page.setContent(`<html><body style="margin:0;background:transparent"><div style="padding:${pad}px;width:${art}px;height:${art}px">${svg.replace('<svg ', `<svg width="${art}" height="${art}" `)}</div></body></html>`);
      await page.screenshot({ path: file, omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
      await page.close();
    }
  }, 60000);

  test('store screenshots', async () => {
    for (let i = 1; i <= 5; i++) {
      const file = join(EXT, 'store', `screenshot-${i}.png`);
      if (existsSync(file)) continue;
      const page = await browser.newPage();
      await page.setViewport({ width: 1280, height: 800 });
      await page.goto(pathToFileURL(join(EXT, 'store', `shot-${i}.html`)).href);
      await page.screenshot({ path: file });
      await page.close();
    }
  }, 120000);

  test('store logo 300x300 for Edge Add-ons', async () => {
    const file = join(EXT, 'store', 'logo-300.png');
    if (existsSync(file)) return;
    const svg = readFileSync(join(EXT, 'store', 'icon.svg'), 'utf8');
    const page = await browser.newPage();
    await page.setViewport({ width: 300, height: 300 });
    await page.setContent(`<html><body style="margin:0;background:transparent"><div style="padding:24px;width:252px;height:252px">${svg.replace('<svg ', '<svg width="252" height="252" ')}</div></body></html>`);
    await page.screenshot({ path: file, omitBackground: true, clip: { x: 0, y: 0, width: 300, height: 300 } });
    await page.close();
  }, 60000);

  test('large promo tile 1400x560 for Edge Add-ons', async () => {
    const file = join(EXT, 'store', 'promo-1400x560.png');
    if (existsSync(file)) return;
    const page = await browser.newPage();
    await page.setViewport({ width: 1400, height: 560 });
    await page.goto(pathToFileURL(join(EXT, 'store', 'promo-large.html')).href);
    await page.screenshot({ path: file });
    await page.close();
  }, 60000);

  test('promo tile', async () => {
    const file = join(EXT, 'store', 'promo-440x280.png');
    if (existsSync(file)) return;
    const page = await browser.newPage();
    await page.setViewport({ width: 440, height: 280 });
    await page.goto(pathToFileURL(join(EXT, 'store', 'promo.html')).href);
    await page.screenshot({ path: file });
    await page.close();
  }, 60000);
});
