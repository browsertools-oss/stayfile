import { loadLib, isHeic, outName, decodeHeic, encode } from './heic.js';
import { uniqueName, makeZip } from './zip.js';

const $ = (id) => document.getElementById(id);
const TYPES = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
const done = []; // { name, blob }
const used = new Set();

function addRow(name, blob, error, px) {
  const li = document.createElement('li');
  if (blob) {
    const src = URL.createObjectURL(blob);
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.width = 64;
    img.height = Math.round((64 * px.height) / px.width);
    img.loading = 'lazy';
    const a = document.createElement('a');
    a.href = src;
    a.download = name;
    a.textContent = `${name} (${Math.max(1, Math.round(blob.size / 1024))} KB)`;
    li.append(img, a);
  } else {
    li.className = 'err';
    li.textContent = `${name}: ${error}`;
  }
  $('results').append(li);
}

async function run(files) {
  const ext = $('format').value;
  const type = TYPES[ext];
  const quality = Math.min(100, Math.max(50, Number($('quality').value) || 92)) / 100;
  const total = files.filter(isHeic).length;
  let n = 0;
  for (const f of files) {
    if (!isHeic(f)) { addRow(f.name, null, 'not a HEIC or HEIF photo, skipped.'); continue; }
    n++;
    $('status').textContent = `Converting ${n} of ${total}: ${f.name}`;
    try {
      const px = await decodeHeic(await loadLib(), new Uint8Array(await f.arrayBuffer()));
      const blob = await encode(px, type, quality);
      const name = uniqueName(outName(f.name, ext), used);
      done.push({ name, blob });
      addRow(name, blob, null, px);
    } catch (e) {
      addRow(f.name, null, e.message);
    }
  }
  $('status').textContent = `${done.length} converted. Click a name to save it.`;
  $('all').hidden = done.length < 2;
}

$('file').addEventListener('change', (e) => { run([...e.target.files]); e.target.value = ''; });
$('drop').addEventListener('dragover', (e) => e.preventDefault());
$('drop').addEventListener('drop', (e) => { e.preventDefault(); run([...e.dataTransfer.files]); });
$('all').addEventListener('click', async () => {
  const files = await Promise.all(done.map(async (d) => ({ name: d.name, bytes: new Uint8Array(await d.blob.arrayBuffer()) })));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([makeZip(files)], { type: 'application/zip' }));
  a.download = 'heic-photos.zip';
  a.click();
});
