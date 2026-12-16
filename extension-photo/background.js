// Stayfile Photo Info. Right-click an image and choose "Photo info and location": the info page opens for it.
// The toolbar button opens the same page empty, to open a photo from your computer.
// Site access is asked for one site at a time (the site the image comes from), only when you click.

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: 'info', title: 'Photo info and location', contexts: ['image'] });
  });
});

// https://cdn.example.com/a/b.jpg gives https://cdn.example.com/* ; data:, blob: and other kinds give ''.
export function originPattern(src) {
  try {
    const u = new URL(src);
    return u.protocol === 'https:' || u.protocol === 'http:' ? `${u.protocol}//${u.hostname}/*` : '';
  } catch {
    return '';
  }
}

function openInfo(params) {
  const q = params ? '?' + new URLSearchParams(params) : '';
  chrome.tabs.create({ url: chrome.runtime.getURL('info.html') + q });
}

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId !== 'info' || !info.srcUrl) return;
  const pattern = originPattern(info.srcUrl);
  if (!pattern) {
    openInfo({ reason: 'local' });
    return;
  }
  // Ask before any await: the menu click is the user gesture the prompt needs.
  // The browser answers at once, with no prompt, when access to that site was already given.
  chrome.permissions.request({ origins: [pattern] }).catch(() => false)
    .then((granted) => openInfo(granted ? { src: info.srcUrl } : { reason: 'permission' }));
});

chrome.action.onClicked.addListener(() => openInfo());
