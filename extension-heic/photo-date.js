// Photo date tools for HEIC to JPG Pro: read the date taken from a HEIC, name files by it, and write it into a JPG.
// Plain functions, no browser APIs, nothing fetched. Shipped only when pro.js turns Pro on.

function boxes(u, dv, start, end) {
  const out = [];
  let p = start;
  while (p + 8 <= end) {
    let size = dv.getUint32(p);
    const type = String.fromCharCode(u[p + 4], u[p + 5], u[p + 6], u[p + 7]);
    let hdr = 8;
    if (size === 1) { size = Number(dv.getBigUint64(p + 8)); hdr = 16; }
    else if (size === 0) size = end - p;
    if (size < hdr || p + size > end) break;
    out.push({ type, body: p + hdr, end: p + size });
    p += size;
  }
  return out;
}

// The Exif block inside a HEIC file, as TIFF bytes (starting with MM or II). null when there is none.
export function heicExif(bytes) {
  try {
    const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    const dv = new DataView(u.buffer, u.byteOffset, u.byteLength);
    const meta = boxes(u, dv, 0, u.length).find((b) => b.type === 'meta');
    if (!meta) return null;
    const inner = boxes(u, dv, meta.body + 4, meta.end);
    const iinf = inner.find((b) => b.type === 'iinf');
    const iloc = inner.find((b) => b.type === 'iloc');
    if (!iinf || !iloc) return null;
    let exifId = null;
    for (const b of boxes(u, dv, iinf.body + 4 + (u[iinf.body] === 0 ? 2 : 4), iinf.end)) {
      const v = u[b.body];
      if (b.type !== 'infe' || v < 2) continue;
      const at = b.body + 4 + (v === 2 ? 2 : 4) + 2;
      if (String.fromCharCode(u[at], u[at + 1], u[at + 2], u[at + 3]) === 'Exif') {
        exifId = v === 2 ? dv.getUint16(b.body + 4) : dv.getUint32(b.body + 4);
        break;
      }
    }
    if (exifId === null) return null;
    const lv = u[iloc.body];
    let p = iloc.body + 4;
    const read = (n) => { let x = 0; for (let i = 0; i < n; i++) x = x * 256 + u[p + i]; p += n; return x; };
    const offSize = u[p] >> 4, lenSize = u[p] & 15, baseSize = u[p + 1] >> 4;
    const idxSize = lv === 1 || lv === 2 ? u[p + 1] & 15 : 0;
    p += 2;
    const count = lv < 2 ? read(2) : read(4);
    for (let i = 0; i < count; i++) {
      const id = lv < 2 ? read(2) : read(4);
      const method = lv === 1 || lv === 2 ? read(2) & 15 : 0;
      read(2);
      const base = read(baseSize);
      const extents = read(2);
      let first = null;
      for (let e = 0; e < extents; e++) {
        if (idxSize) read(idxSize);
        const off = read(offSize), len = read(lenSize);
        first ??= { off: base + off, len };
      }
      if (id !== exifId) continue;
      if (method !== 0 || !first || first.len < 8 || first.off + first.len > u.length) return null;
      const t = first.off + 4 + dv.getUint32(first.off);
      return t + 8 <= first.off + first.len ? u.slice(t, first.off + first.len) : null;
    }
    return null;
  } catch {
    return null;
  }
}

// Reads the date taken and the camera from TIFF bytes. Missing fields are ''.
export function readExif(tiff) {
  const out = { date: '', make: '', model: '' };
  try {
    const dv = new DataView(tiff.buffer, tiff.byteOffset, tiff.byteLength);
    const le = tiff[0] === 0x49;
    const u16 = (o) => dv.getUint16(o, le), u32 = (o) => dv.getUint32(o, le);
    const ascii = (e) => {
      const n = u32(e + 4), at = n <= 4 ? e + 8 : u32(e + 8);
      let s = '';
      for (let i = 0; i < n && tiff[at + i]; i++) s += String.fromCharCode(tiff[at + i]);
      return s.trim();
    };
    const ifd = (o, fn) => { const n = u16(o); for (let i = 0; i < n; i++) fn(u16(o + 2 + i * 12), o + 2 + i * 12); };
    let exifAt = 0;
    ifd(u32(4), (tag, e) => {
      if (tag === 0x010f) out.make = ascii(e);
      if (tag === 0x0110) out.model = ascii(e);
      if (tag === 0x8769) exifAt = u32(e + 8);
    });
    if (exifAt) ifd(exifAt, (tag, e) => { if (tag === 0x9003) out.date = ascii(e); });
    if (!/^\d{4}:\d\d:\d\d \d\d:\d\d:\d\d$/.test(out.date) || out.date.startsWith('0000')) out.date = '';
  } catch { /* unreadable: keep what we have */ }
  return out;
}

// 2019:08:21 10:57:23 and jpg give 2019-08-21_10-57-23.jpg. '' when there is no date.
export function dateName(date, ext) {
  if (!date) return '';
  return `${date.slice(0, 10).replace(/:/g, '-')}_${date.slice(11).replace(/:/g, '-')}.${ext}`;
}

// A small new Exif block: camera make and model, orientation 1 (the pixels are already turned), date taken twice.
// Never anything else, so location and other details are left out.
export function dateExif({ date, make, model }) {
  const enc = (s) => [...String(s).slice(0, 60)].map((c) => c.charCodeAt(0) & 0x7f).concat(0);
  const ifd0 = [];
  if (make) ifd0.push([0x010f, 2, enc(make)]);
  if (model) ifd0.push([0x0110, 2, enc(model)]);
  ifd0.push([0x0112, 3, 1]);
  ifd0.push([0x8769, 4, 0]);
  const exif = [[0x9003, 2, enc(date)], [0x9004, 2, enc(date)]];
  const ifdLen = (list) => 2 + list.length * 12 + 4;
  const data = (list) => list.reduce((n, [, t, v]) => n + (t === 2 && v.length > 4 ? v.length + (v.length & 1) : 0), 0);
  const exifStart = 8 + ifdLen(ifd0) + data(ifd0);
  const size = exifStart + ifdLen(exif) + data(exif);
  const out = new Uint8Array(size);
  const dv = new DataView(out.buffer);
  out.set([0x4d, 0x4d, 0, 42, 0, 0, 0, 8]);
  ifd0[ifd0.length - 1][2] = exifStart;
  const write = (list, at) => {
    let dataAt = at + ifdLen(list);
    dv.setUint16(at, list.length);
    list.forEach(([tag, type, v], i) => {
      const e = at + 2 + i * 12;
      dv.setUint16(e, tag);
      dv.setUint16(e + 2, type);
      if (type === 2) {
        dv.setUint32(e + 4, v.length);
        if (v.length <= 4) out.set(v, e + 8);
        else { dv.setUint32(e + 8, dataAt); out.set(v, dataAt); dataAt += v.length + (v.length & 1); }
      } else if (type === 3) { dv.setUint32(e + 4, 1); dv.setUint16(e + 8, v); }
      else { dv.setUint32(e + 4, 1); dv.setUint32(e + 8, v); }
    });
    dv.setUint32(at + 2 + list.length * 12, 0);
  };
  write(ifd0, 8);
  write(exif, exifStart);
  return out;
}

// The JPG with an Exif block put right after its start marker.
export function addExifToJpeg(jpeg, tiff) {
  if (jpeg[0] !== 0xff || jpeg[1] !== 0xd8) return jpeg;
  const len = tiff.length + 8;
  const app1 = new Uint8Array(len + 2);
  app1.set([0xff, 0xe1, len >> 8, len & 255, 0x45, 0x78, 0x69, 0x66, 0, 0]);
  app1.set(tiff, 10);
  const out = new Uint8Array(jpeg.length + app1.length);
  out.set(jpeg.subarray(0, 2));
  out.set(app1, 2);
  out.set(jpeg.subarray(2), 2 + app1.length);
  return out;
}
