import { loadLib, isHeic, outName, decodeHeic, encode } from './heic.js';
import { uniqueName } from './zip.js';

const $ = (id) => document.getElementById(id);
const TYPES = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
const done = []; // { name, blob }
const used = new Set();

function addRow(name, blob, error) {
  const li = document.createElement('li');
  if (blob) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.textContent = `${name} (${Math.max(1, Math.round(blob.size / 1024))} KB)`;
    li.append(a);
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
  for (const f of files) {
    if (!isHeic(f)) { addRow(f.name, null, 'not a HEIC or HEIF photo, skipped.'); continue; }
    $('status').textContent = `Converting ${f.name}`;
    try {
      const px = await decodeHeic(await loadLib(), new Uint8Array(await f.arrayBuffer()));
      const blob = await encode(px, type, quality);
      const name = uniqueName(outName(f.name, ext), used);
      done.push({ name, blob });
      addRow(name, blob);
    } catch (e) {
      addRow(f.name, null, e.message);
    }
  }
  $('status').textContent = `${done.length} converted. Click a name to save it.`;
}

$('file').addEventListener('change', (e) => { run([...e.target.files]); e.target.value = ''; });
$('drop').addEventListener('dragover', (e) => e.preventDefault());
$('drop').addEventListener('drop', (e) => { e.preventDefault(); run([...e.dataTransfer.files]); });
