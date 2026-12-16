// Photo Info Pro: the key check, then many photos at once, each without its location, in one zip.
// Loaded only when pro.js turns Pro on.
import { BUY_URL, unlock, askToSendKey } from './license.js';
import { makeZip, uniqueName } from './zip.js';
import { kind, withoutLocation, copyName } from './photo.js';

const $ = (id) => document.getElementById(id);
const SAVED = 'stayfile-pro'; // localStorage of the extension page: { ok, key, activationId }
const load = () => { try { return JSON.parse(localStorage.getItem(SAVED) || '{}'); } catch { return {}; } };
let zipUrl = '';

function show(ok) {
  $('proOptions').hidden = !ok;
  $('proLocked').hidden = ok;
}

// Every JPG and PNG in files, without its location. Returns { files, skipped } for makeZip.
export async function batch(files) {
  const out = [];
  const used = new Set();
  let skipped = 0;
  for (const f of files) {
    const bytes = new Uint8Array(await f.arrayBuffer());
    const k = kind(bytes);
    const clean = k === 'jpg' || k === 'png' ? withoutLocation(bytes) : null;
    if (!clean) { skipped++; continue; }
    out.push({ name: uniqueName(copyName(f.name, 'no-location', k), used), bytes: clean });
  }
  return { files: out, skipped };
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
    const r = await unlock($('key').value, load(), 'Stayfile Photo Info');
    localStorage.setItem(SAVED, JSON.stringify(r));
    $('proStatus').textContent = r.ok ? '' : 'That key was not accepted. Check it against your receipt email, or write to us through stayfile.app/contact.';
    show(r.ok);
  });
  $('many').addEventListener('change', async () => {
    if (!load().ok) return show(false);
    $('zip').hidden = true;
    if (zipUrl) URL.revokeObjectURL(zipUrl);
    $('batchStatus').textContent = 'Removing the location...';
    const { files, skipped } = await batch([...$('many').files]);
    if (!files.length) {
      $('batchStatus').textContent = 'None of those files is a JPG or PNG photo.';
      return;
    }
    zipUrl = URL.createObjectURL(new Blob([makeZip(files)], { type: 'application/zip' }));
    $('zip').href = zipUrl;
    $('zip').hidden = false;
    $('batchStatus').textContent = `${files.length} photos ready without their location` + (skipped ? `, ${skipped} skipped (not JPG or PNG).` : '.');
  });
}
