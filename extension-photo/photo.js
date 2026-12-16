// Plain functions for Stayfile Photo Info: what kind of file, what it holds, and the cleaned copies.
// No browser APIs, nothing fetched. exif.js is made from src/lib/exif.ts by the build.
import { readJpegMeta, stripJpeg, readPngMeta, stripPng } from './exif.js';
import { cleanExif, addExifToJpeg } from './exif-write.js';

export function kind(b) {
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png';
  const brand = b.length > 12 ? String.fromCharCode(...b.subarray(4, 12)) : '';
  if (/^ftyp(heic|heix|mif1|msf1|hevc)/.test(brand)) return 'heic';
  return '';
}

export function readMeta(b) {
  const k = kind(b);
  if (k === 'jpg') return readJpegMeta(b);
  if (k === 'png') return readPngMeta(b);
  return { found: [] };
}

// 2026:11:20 10:30:00 becomes 2026-11-20 10:30:00.
export function showDate(taken) {
  return /^\d{4}:\d\d:\d\d /.test(taken || '') ? taken.slice(0, 10).replace(/:/g, '-') + taken.slice(10) : '';
}

// Rows for the info table, in order. Every row is [label, text].
export function rows(meta, { bytes = 0, width = 0, height = 0 } = {}) {
  const out = [];
  out.push(['Date taken', showDate(meta.taken) || 'Not recorded']);
  out.push(['Camera', [meta.make, meta.model].filter(Boolean).join(' ') || 'Not recorded']);
  if (meta.software) out.push(['Software', meta.software]);
  out.push(['Location', meta.gps ? `Yes: ${meta.gps.lat.toFixed(5)}, ${meta.gps.lon.toFixed(5)}` : 'None found']);
  if (width && height) out.push(['Size', `${width} x ${height} pixels`]);
  if (bytes) out.push(['File size', bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`]);
  out.push(['Metadata found', meta.found.length ? meta.found.join(', ') : 'None']);
  return out;
}

// A copy without the location: date taken, camera and rotation kept, everything else left out.
// The picture data is copied byte for byte. PNG: every metadata chunk goes.
export function withoutLocation(b) {
  const k = kind(b);
  if (k === 'png') return stripPng(b).bytes;
  if (k !== 'jpg') return null;
  const m = readJpegMeta(b);
  const bare = stripJpeg(b, false).bytes;
  if (!m.taken && !m.make && !m.model && !(m.orientation > 1)) return bare;
  return addExifToJpeg(bare, cleanExif({ date: m.taken, make: m.make, model: m.model, orientation: m.orientation }));
}

// A copy with no metadata at all. JPG keeps only the rotation so the photo stays upright.
export function withoutAll(b) {
  const k = kind(b);
  if (k === 'png') return stripPng(b).bytes;
  if (k === 'jpg') return stripJpeg(b, true).bytes;
  return null;
}

// https://example.com/a/IMG_0042.JPG?w=300 gives IMG_0042. '' gives photo.
export function baseName(name) {
  return String(name || '').replace(/[?#].*$/, '').split('/').pop().replace(/\.[^.]*$/, '') || 'photo';
}

// IMG_0042.JPG and 'no-location' give IMG_0042-no-location.jpg.
export function copyName(name, suffix, k) {
  return `${baseName(name)}-${suffix}.${k === 'png' ? 'png' : 'jpg'}`;
}
