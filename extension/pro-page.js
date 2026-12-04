// The Pro page: buy link, license key check and the two settings for Save every image.
import { BUY_URL, DEFAULTS, checkKey } from './pro.js';

const $ = (id) => document.getElementById(id);
const status = $('status');

if (BUY_URL) {
  $('buy').href = BUY_URL;
  $('buyWrap').hidden = false;
}

const saved = await chrome.storage.local.get({ ...DEFAULTS, proKey: '' });
$('key').value = saved.proKey;
$('format').value = saved.format;
$('minSize').value = String(saved.minSize);
if (saved.proValid) status.textContent = 'Pro is on. Right-click an empty part of any page and choose Save every image on this page.';

$('check').addEventListener('click', async () => {
  const key = $('key').value.trim();
  status.textContent = 'Checking the key...';
  const ok = await checkKey(key);
  await chrome.storage.local.set({ proKey: key, proValid: ok });
  status.textContent = ok
    ? 'Pro is on. Right-click an empty part of any page and choose Save every image on this page.'
    : 'That key was not accepted. Check it against your receipt email, or write to us through stayfile.app/contact.';
});

$('format').addEventListener('change', () => chrome.storage.local.set({ format: $('format').value }));
$('minSize').addEventListener('change', () => chrome.storage.local.set({ minSize: Number($('minSize').value) }));
