// Loads extension/ unpacked in real Chrome and runs the service worker's converter and download.
import { describe, test, expect, beforeAll, afterAll } from 'vitest';
import { createServer, type Server } from 'node:http';
import { existsSync, mkdtempSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import puppeteer, { type Browser, type WebWorker } from 'puppeteer-core';

const CHROME = '/usr/bin/google-chrome';
const EXT = resolve('extension');
const ready = existsSync(CHROME) && existsSync(join(EXT, 'manifest.json'));

describe.skipIf(!ready)('image saver extension in real Chrome', () => {
  let browser: Browser;
  let server: Server;
  let worker: WebWorker;
  let url = '';
  let second = '';
  let tinyUrl = '';
  let downloads = '';

  beforeAll(async () => {
    browser = await puppeteer.launch({
      executablePath: CHROME,
      headless: true,
      pipe: true,
      enableExtensions: [EXT],
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    });
    const page = await browser.newPage();
    const { big: webp, tiny } = await page.evaluate(async () => {
      const make = async (w: number, h: number) => {
        const c = new OffscreenCanvas(w, h);
        const x = c.getContext('2d')!;
        x.fillStyle = 'red';
        x.fillRect(0, 0, w, h);
        const b = await c.convertToBlob({ type: 'image/webp' });
        return Array.from(new Uint8Array(await b.arrayBuffer()));
      };
      return { big: await make(4, 3), tiny: await make(1, 1) };
    });
    await page.close();
    // The header lets the extension read the image without the optional host permission.
    server = createServer((req, res) => {
      res.writeHead(200, { 'content-type': 'image/webp', 'access-control-allow-origin': '*' });
      res.end(Buffer.from(String(req.url).includes('tiny') ? tiny : webp));
    });
    await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
    const address = server.address();
    const port = typeof address === 'object' && address ? address.port : 0;
    url = `http://127.0.0.1:${port}/photos/red%20square.webp`;
    second = `http://127.0.0.1:${port}/photos/second.webp`;
    tinyUrl = `http://127.0.0.1:${port}/tiny.webp`;
    const target = await browser.waitForTarget((t) => t.type() === 'service_worker' && t.url().endsWith('/background.js'), { timeout: 15000 });
    worker = (await target.worker())!;
    downloads = mkdtempSync(join(tmpdir(), 'stayfile-dl-'));
    const cdp = await browser.target().createCDPSession();
    await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: downloads });
  }, 60000);

  afterAll(async () => {
    await browser?.close();
    server?.close();
  });

  const head = (fmt: string) =>
    worker.evaluate(async (u: string, f: string) => {
      const res = await fetch(u);
      const out = await (self as any).stayfile.convertBlob(await res.blob(), f);
      return Array.from(new Uint8Array(await out.slice(0, 4).arrayBuffer()));
    }, url, fmt);

  test('turns a WebP into a PNG', async () => {
    expect(await head('png')).toEqual([0x89, 0x50, 0x4e, 0x47]);
  }, 30000);

  test('turns a WebP into a JPG', async () => {
    expect((await head('jpg')).slice(0, 3)).toEqual([0xff, 0xd8, 0xff]);
  }, 30000);

  test('saves the PNG through the downloads API', async () => {
    await worker.evaluate((u: string) => (self as any).stayfile.saveImage(u, 'png'), url);
    let files: string[] = [];
    for (let i = 0; i < 40 && !files.some((f) => f.endsWith('.png')); i++) {
      await new Promise((r) => setTimeout(r, 250));
      files = readdirSync(downloads);
    }
    const png = files.find((f) => f.endsWith('.png'));
    expect(png).toBeTruthy();
    expect([...readFileSync(join(downloads, png!)).subarray(0, 4)]).toEqual([0x89, 0x50, 0x4e, 0x47]);
  }, 30000);

  test('collects the page\'s images', async () => {
    const page = await browser.newPage();
    const source = readFileSync(join(EXT, 'collect.js'), 'utf8').replace('export function', 'function');
    await page.setContent(`<img src="${url}"><img src="${second}"><img src="${tinyUrl}">`);
    await page.addScriptTag({ content: source });
    await page.waitForFunction(() => Array.from(document.images).every((i) => i.complete));
    const found = await page.evaluate((min: number) => (window as any).collectImages(min), 2);
    expect(found).toEqual([url, second]);
    await page.close();
  }, 30000);
});
