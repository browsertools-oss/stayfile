import { describe, test, expect } from 'vitest';
// @ts-expect-error plain JS module without types
import { fileName } from '../extension/convert.js';

describe('extension file names', () => {
  test('keeps the image name and swaps the extension', () => {
    expect(fileName('https://x.com/a/photo.webp?w=2', 'png')).toBe('photo.png');
    expect(fileName('https://x.com/a/my%20cat.avif', 'jpg')).toBe('my-cat.jpg');
  });
  test('falls back to image', () => {
    expect(fileName('data:image/webp;base64,AAAA', 'png')).toBe('image.png');
    expect(fileName('https://x.com/', 'webp')).toBe('image.webp');
    expect(fileName('not a url', 'png')).toBe('image.png');
  });
});
