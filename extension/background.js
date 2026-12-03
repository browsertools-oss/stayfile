import { FORMATS, fileName, convertBlob, blobToDataUrl } from './convert.js';

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: 'save', title: 'Save image as', contexts: ['image'] });
    chrome.contextMenus.create({ id: 'png', parentId: 'save', title: 'PNG', contexts: ['image'] });
    chrome.contextMenus.create({ id: 'jpg', parentId: 'save', title: 'JPG', contexts: ['image'] });
    chrome.contextMenus.create({ id: 'webp', parentId: 'save', title: 'WebP', contexts: ['image'] });
  });
});

export async function saveImage(src, fmt) {
  const res = await fetch(src);
  if (!res.ok) throw new Error(`The image could not be fetched (${res.status}).`);
  const out = await convertBlob(await res.blob(), fmt);
  return chrome.downloads.download({ url: await blobToDataUrl(out), filename: fileName(src, fmt), conflictAction: 'uniquify' });
}

function showHelp(reason) {
  chrome.tabs.create({ url: chrome.runtime.getURL('help.html') + '?reason=' + encodeURIComponent(reason) });
}

chrome.contextMenus.onClicked.addListener((info) => {
  const fmt = String(info.menuItemId);
  if (!(fmt in FORMATS) || !info.srcUrl) return;
  // Ask before any await: the menu click is the user gesture Chrome needs to show the prompt.
  // Chrome answers at once, with no prompt, when access was already granted.
  const asked = chrome.permissions.request({ origins: ['<all_urls>'] }).catch(() => false);
  asked.then((granted) => saveImage(info.srcUrl, fmt).catch(() => showHelp(granted ? 'failed' : 'permission')));
});

// For the browser test only: it calls these through the service worker.
self.stayfile = { saveImage, convertBlob };
