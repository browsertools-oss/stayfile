// HEIC to JPG Pro: the key check and the three batch options on the converter page. Loaded only when pro.js turns Pro on.
import { BUY_URL, unlock, askToSendKey } from './license.js';
export { heicExif, readExif, dateName, dateExif, addExifToJpeg } from './photo-date.js';

const $ = (id) => document.getElementById(id);
const SAVED = 'stayfile-pro'; // localStorage of the extension page: { ok, key, activationId }
const load = () => { try { return JSON.parse(localStorage.getItem(SAVED) || '{}'); } catch { return {}; } };

function show(ok) {
  $('proOptions').hidden = !ok;
  $('proLocked').hidden = ok;
}

export function setup() {
  $('pro').hidden = false;
  $('buy').href = BUY_URL;
  const saved = load();
  $('key').value = saved.key || '';
  show(!!saved.ok);
  $('check').addEventListener('click', async () => {
    if (!(await askToSendKey())) {
      $('proStatus').textContent = 'Firefox needs your OK before the key is sent to the payment provider. Press Check key again and choose Allow.';
      return;
    }
    $('proStatus').textContent = 'Checking the key...';
    const r = await unlock($('key').value, load(), 'Stayfile HEIC to JPG');
    localStorage.setItem(SAVED, JSON.stringify(r));
    $('proStatus').textContent = r.ok ? '' : 'That key was not accepted. Check it against your receipt email, or write to us through stayfile.app/contact.';
    show(r.ok);
  });
}

// This batch's Pro options, or null when Pro is not unlocked on this install.
export function options() {
  if (!load().ok) return null;
  return { max: Number($('maxSide').value) || 0, byDate: $('byDate').checked, keepDate: $('keepDate').checked };
}
