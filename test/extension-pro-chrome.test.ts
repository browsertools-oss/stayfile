// Loads a copy of extension/ with Pro switched on in real Chrome and saves every image on a page as one zip.
import { describe, test, expect, beforeAll, afterAll } from 'vitest';
import { createServer, type Server } from 'node:http';
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { unzipSync } from 'fflate';
import puppeteer, { type Browser, type WebWorker } from 'puppeteer-core';

const CHROME = '/usr/bin/google-chrome';
const ready = existsSync(CHROME) && existsSync(resolve('extension', 'zip.js'));

describe.skipIf(!ready)('image saver Pro in real Chrome', () => {
  let browser: Browser;
  let server: Server;
  let worker: WebWorker;
  let base = '';
  let downloads = '';

  beforeAll(async () => {
    // A Pro copy: the flag on, a test organization ID, the Pro permissions, and host access granted at install.
    const ext = mkdtempSync(join(tmpdir(), 'stayfile-pro-'));
    cpSync(resolve('extension'), ext, { recursive: true });
    const pro = join(ext, 'pro.js');
    writeFileSync(pro, readFileSync(pro, 'utf8').replace('PRO_ENABLED = false', 'PRO_ENABLED = true').replace(/POLAR_ORG_ID = '[^']*'/, "POLAR_ORG_ID = 'org_test'"));
    const mf = JSON.parse(readFileSync(join(ext, 'manifest.json'), 'utf8'));
    mf.permissions.push('scripting', 'storage');
    mf.host_permissions = ['<all_urls>'];
    writeFileSync(join(ext, 'manifest.json'), JSON.stringify(mf));

    browser = await puppeteer.launch({ executablePath: CHROME, headless: true, pipe: true, enableExtensions: [ext], args: ['--no-sandbox', '--disable-dev-shm-usage'] });
    const page = await browser.newPage();
    const { big, small } = await page.evaluate(async () => {
      const make = async (n: number) => {
        const c = new OffscreenCanvas(n, n);
        const x = c.getContext('2d')!;
        x.fillStyle = 'red';
        x.fillRect(0, 0, n, n);
        return Array.from(new Uint8Array(await (await c.convertToBlob({ type: 'image/webp' })).arrayBuffer()));
      };
      return { big: await make(120), small: await make(20) };
    });
    await page.close();
    server = createServer((req, res) => {
      if (String(req.url).startsWith('/page')) {
        res.writeHead(200, { 'content-type': 'text/html' });
        res.end('<img src="/a/cat.webp"><img src="/b/cat.webp"><img src="/dog.webp"><img src="/a/cat.webp">');
        return;
      }
      res.writeHead(200, { 'content-type': 'image/webp', 'access-control-allow-origin': '*' });
      res.end(Buffer.from(String(req.url).includes('dog') ? small : big));
    });
    await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
    const address = server.address();
    base = `http://127.0.0.1:${typeof address === 'object' && address ? address.port : 0}`;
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

  const tabOf = async (url: string) => {
    const page = await browser.newPage();
    await page.goto(url);
    await page.waitForFunction(() => Array.from(document.images).every((i) => i.complete));
    const id = await worker.evaluate(async (u: string) => (await chrome.tabs.query({ url: u }))[0]?.id, url);
    return { page, id: id as number };
  };

  test('without a valid key it opens the Pro page and saves nothing', async () => {
    await worker.evaluate(() => chrome.storage.local.clear());
    const { page, id } = await tabOf(`${base}/page1`);
    expect(await worker.evaluate((t: number, u: string) => (self as any).stayfile.saveAll(t, u), id, `${base}/page1`)).toBe(0);
    const tabs = await worker.evaluate(async () => (await chrome.tabs.query({})).map((t) => t.url || t.pendingUrl || ''));
    expect(tabs.some((u: string) => u.endsWith('/pro.html'))).toBe(true);
    await page.close();
  }, 30000);

  test('with Pro on, every large image is saved as PNG in one zip', async () => {
    await worker.evaluate(() => chrome.storage.local.set({ proValid: true, format: 'png', minSize: 100 }));
    const { page, id } = await tabOf(`${base}/page2`);
    expect(await worker.evaluate((t: number, u: string) => (self as any).stayfile.saveAll(t, u), id, `${base}/page2`)).toBe(2);
    let files: string[] = [];
    for (let i = 0; i < 40 && !files.some((f) => f.endsWith('.zip')); i++) {
      await new Promise((r) => setTimeout(r, 250));
      files = readdirSync(downloads);
    }
    const zip = files.find((f) => f.endsWith('.zip'));
    expect(zip).toBeTruthy();
    const inside = unzipSync(readFileSync(join(downloads, zip!)));
    expect(Object.keys(inside).sort()).toEqual(['cat-2.png', 'cat.png']);
    expect([...inside['cat.png'].subarray(0, 4)]).toEqual([0x89, 0x50, 0x4e, 0x47]);
    await page.close();
  }, 30000);

  test('the popup shows the Pro line', async () => {
    const id = new URL(worker.url()).host;
    const page = await browser.newPage();
    await page.goto(`chrome-extension://${id}/popup.html`);
    await page.waitForFunction(() => !document.getElementById('pro')!.hidden);
    await page.close();
  }, 30000);
});
