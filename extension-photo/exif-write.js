// Writes a small new Exif block for Stayfile Photo Info: camera make and model, the orientation, and the date taken.
// Never anything else, so the location and every other detail stay out of the copy.
const DATE = /^\d{4}:\d\d:\d\d \d\d:\d\d:\d\d$/;

export function cleanExif({ date = '', make = '', model = '', orientation = 1 } = {}) {
  const enc = (s) => [...String(s).slice(0, 60)].map((c) => c.charCodeAt(0) & 0x7f).concat(0);
  const ifd0 = [];
  if (make) ifd0.push([0x010f, 2, enc(make)]);
  if (model) ifd0.push([0x0110, 2, enc(model)]);
  ifd0.push([0x0112, 3, orientation >= 1 && orientation <= 8 ? orientation : 1]);
  const exif = DATE.test(date) ? [[0x9003, 2, enc(date)], [0x9004, 2, enc(date)]] : [];
  if (exif.length) ifd0.push([0x8769, 4, 0]);
  const ifdLen = (list) => 2 + list.length * 12 + 4;
  const data = (list) => list.reduce((n, [, t, v]) => n + (t === 2 && v.length > 4 ? v.length + (v.length & 1) : 0), 0);
  const exifStart = 8 + ifdLen(ifd0) + data(ifd0);
  const size = exifStart + (exif.length ? ifdLen(exif) + data(exif) : 0);
  const out = new Uint8Array(size);
  const dv = new DataView(out.buffer);
  out.set([0x4d, 0x4d, 0, 42, 0, 0, 0, 8]);
  if (exif.length) ifd0[ifd0.length - 1][2] = exifStart;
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
  if (exif.length) write(exif, exifStart);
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
