// The Pro page: buy link, license key check and the two settings for Save every image.
import { DEFAULTS } from './pro.js';
import { BUY_URL, unlock, askToSendKey } from './license.js';

const $ = (id) => document.getElementById(id);
const status = $('status');

if (BUY_URL) {
  $('buy').href = BUY_URL;
  $('buyWrap').hidden = false;
}

const saved = await chrome.storage.local.get({ ...DEFAULTS, proKey: '', activationId: '' });
$('key').value = saved.proKey;
$('format').value = saved.format;
$('minSize').value = String(saved.minSize);
if (saved.proValid) status.textContent = 'Pro is on. Right-click an empty part of any page and choose Save every image on this page.';

$('check').addEventListener('click', async () => {
  if (!(await askToSendKey())) {
    status.textContent = 'Firefox needs your OK before the key is sent to the payment provider. Press Check key again and choose Allow.';
    return;
  }
  const key = $('key').value.trim();
  status.textContent = 'Checking the key...';
  const r = await unlock(key, { key: saved.proKey, activationId: saved.activationId }, 'Stayfile Image Saver');
  saved.proKey = r.key;
  saved.activationId = r.activationId;
  await chrome.storage.local.set({ proKey: r.key, activationId: r.activationId, proValid: r.ok });
  status.textContent = r.ok
    ? 'Pro is on. Right-click an empty part of any page and choose Save every image on this page.'
    : 'That key was not accepted. Check it against your receipt email, or write to us through stayfile.app/contact.';
});

$('format').addEventListener('change', () => chrome.storage.local.set({ format: $('format').value }));
$('minSize').addEventListener('change', () => chrome.storage.local.set({ minSize: Number($('minSize').value) }));
