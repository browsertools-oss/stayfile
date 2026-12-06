import { FORMATS, fileName, convertBlob, blobToDataUrl } from './convert.js';
import { PRO_ENABLED, DEFAULTS } from './pro.js';
import { collectImages } from './collect.js';
import { makeZip, uniqueName } from './zip.js';

const MAX_IMAGES = 300;

// Firefox's downloads API refuses data: URLs, and its background page can make blob: URLs.
// Chrome's service worker has no URL.createObjectURL, so Chrome keeps the data URL.
async function downloadUrl(blob) {
  return typeof URL.createObjectURL === 'function' ? URL.createObjectURL(blob) : blobToDataUrl(blob);
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: 'save', title: 'Save image as', contexts: ['image'] });
    chrome.contextMenus.create({ id: 'png', parentId: 'save', title: 'PNG', contexts: ['image'] });
    chrome.contextMenus.create({ id: 'jpg', parentId: 'save', title: 'JPG', contexts: ['image'] });
    chrome.contextMenus.create({ id: 'webp', parentId: 'save', title: 'WebP', contexts: ['image'] });
    if (PRO_ENABLED) chrome.contextMenus.create({ id: 'all', title: 'Save every image on this page', contexts: ['page'] });
  });
});

export async function saveImage(src, fmt) {
  const res = await fetch(src);
  if (!res.ok) throw new Error(`The image could not be fetched (${res.status}).`);
  const out = await convertBlob(await res.blob(), fmt);
  return chrome.downloads.download({ url: await downloadUrl(out), filename: fileName(src, fmt), conflictAction: 'uniquify' });
}

// Pro: every image on the tab at least minSize wide and tall, converted to the saved format, in one zip.
// Returns the number of images in the zip; 0 means nothing was saved.
export async function saveAll(tabId, pageUrl) {
  const s = await chrome.storage.local.get(DEFAULTS);
  if (!s.proValid) {
    await chrome.tabs.create({ url: chrome.runtime.getURL('pro.html') });
    return 0;
  }
  const [{ result: list = [] } = {}] = await chrome.scripting.executeScript({ target: { tabId }, func: collectImages, args: [s.minSize] });
  const files = [];
  const used = new Set();
  for (const src of list.slice(0, MAX_IMAGES)) {
    try {
      const res = await fetch(src);
      if (!res.ok) continue;
      const out = await convertBlob(await res.blob(), s.format);
      files.push({ name: uniqueName(fileName(src, s.format), used), bytes: new Uint8Array(await out.arrayBuffer()) });
    } catch {
      // skip an image that can't be read or decoded (SVG, blocked server)
    }
  }
  if (!files.length) {
    showHelp('none');
    return 0;
  }
  let host = 'page';
  try { host = new URL(pageUrl).hostname.replace(/^www\./, '').replace(/[^\w.-]+/g, '-') || 'page'; } catch { /* keep "page" */ }
  const zip = new Blob([makeZip(files)], { type: 'application/zip' });
  await chrome.downloads.download({ url: await downloadUrl(zip), filename: `images-${host}.zip`, conflictAction: 'uniquify' });
  return files.length;
}

function showHelp(reason) {
  chrome.tabs.create({ url: chrome.runtime.getURL('help.html') + '?reason=' + encodeURIComponent(reason) });
}

chrome.contextMenus.onClicked.addListener((info, tab) => {
  const id = String(info.menuItemId);
  // Ask before any await: the menu click is the user gesture Chrome needs to show the prompt.
  // Chrome answers at once, with no prompt, when access was already granted.
  if (id === 'all' && PRO_ENABLED && tab?.id !== undefined) {
    const asked = chrome.permissions.request({ origins: ['<all_urls>'] }).catch(() => false);
    asked.then((granted) => (granted ? saveAll(tab.id, tab.url).catch(() => showHelp('failed')) : showHelp('permission')));
    return;
  }
  if (!(id in FORMATS) || !info.srcUrl) return;
  const asked = chrome.permissions.request({ origins: ['<all_urls>'] }).catch(() => false);
  asked.then((granted) => saveImage(info.srcUrl, id).catch(() => showHelp(granted ? 'failed' : 'permission')));
});

// For the browser test only: it calls these through the service worker.
self.stayfile = { saveImage, saveAll, convertBlob };
