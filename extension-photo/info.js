// The Photo Info page: open a photo (from your computer, or the image you right-clicked), show what it holds,
// and offer two cleaned copies. Nothing leaves the computer: the copies are made here and saved as links.
import { kind, readMeta, rows, withoutLocation, withoutAll, baseName, copyName } from './photo.js';
import { PRO_ENABLED } from './pro.js';

const $ = (id) => document.getElementById(id);
const MESSAGES = {
  permission: 'Photo info needs your permission to read images from that site. Right-click the image again and choose Allow, or save the image and open it here.',
  local: "This image can't be read from the page. Save it to your computer and open it here.",
  fetch: 'The image could not be downloaded from the site. Save it to your computer and open it here.',
  heic: 'This is a HEIC photo. Photo info reads JPG and PNG. Convert it to JPG first, for example at stayfile.app/heic-to-jpg/.',
  other: 'Photo info reads JPG and PNG photos. This file is neither.',
};
let urls = [];

function status(text) {
  $('status').textContent = text;
}

async function pixelSize(blob) {
  try {
    const bmp = await createImageBitmap(blob);
    const s = { width: bmp.width, height: bmp.height };
    bmp.close();
    return s;
  } catch {
    return {};
  }
}

function setLink(a, bytes, name, type) {
  const url = URL.createObjectURL(new Blob([bytes], { type }));
  urls.push(url);
  a.href = url;
  a.download = name;
}

export async function show(bytes, name) {
  urls.forEach((u) => URL.revokeObjectURL(u));
  urls = [];
  $('result').hidden = true;
  const k = kind(bytes);
  if (k !== 'jpg' && k !== 'png') {
    status(k === 'heic' ? MESSAGES.heic : MESSAGES.other);
    return;
  }
  const type = k === 'png' ? 'image/png' : 'image/jpeg';
  const meta = readMeta(bytes);
  const size = await pixelSize(new Blob([bytes], { type }));
  $('info').tBodies[0].replaceChildren(...rows(meta, { bytes: bytes.length, ...size }).map(([label, text]) => {
    const tr = document.createElement('tr');
    const th = document.createElement('th');
    const td = document.createElement('td');
    th.textContent = label;
    td.textContent = text;
    tr.append(th, td);
    return tr;
  }));
  $('name').textContent = baseName(name);
  setLink($('noLocation'), withoutLocation(bytes), copyName(name, 'no-location', k), type);
  setLink($('noMeta'), withoutAll(bytes), copyName(name, 'no-metadata', k), type);
  // A PNG's two copies are the same, so it gets one button.
  $('noLocation').hidden = k === 'png';
  $('keepNote').hidden = k === 'png';
  status(meta.gps ? 'This photo holds a location.' : 'No location found in this photo.');
  $('result').hidden = false;
}

async function openFile(file) {
  if (!file) return;
  status('Reading the photo...');
  await show(new Uint8Array(await file.arrayBuffer()), file.name);
}

async function openUrl(src) {
  status('Reading the image...');
  try {
    const res = await fetch(src);
    if (!res.ok) throw new Error(String(res.status));
    await show(new Uint8Array(await res.arrayBuffer()), src);
  } catch {
    status(MESSAGES.fetch);
  }
}

const drop = $('drop');
$('file').addEventListener('change', () => openFile($('file').files[0]));
drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
drop.addEventListener('dragleave', () => drop.classList.remove('over'));
drop.addEventListener('drop', (e) => {
  e.preventDefault();
  drop.classList.remove('over');
  openFile(e.dataTransfer.files[0]);
});

if (PRO_ENABLED) (await import('./pro-ui.js')).setup();

const q = new URLSearchParams(location.search);
if (q.get('reason')) status(MESSAGES[q.get('reason')] || MESSAGES.fetch);
else if (q.get('src')) openUrl(q.get('src'));
