import { describe, test, expect } from 'vitest';
import { readTelegram } from '../src/lib/telegram';
import { chatRows } from '../src/lib/whatsapp';

const json = (messages: unknown[]) => JSON.stringify({ messages });

describe('readTelegram', () => {
  test('reads a string text and splits the date and time', () => {
    const c = readTelegram(
      json([{ type: 'message', date: '2026-11-20T14:05:09', from: 'Anna', text: 'See you at 6' }]),
    );
    expect(c.messages).toHaveLength(1);
    expect(c.messages[0]).toMatchObject({
      date: '2026-11-20',
      time: '14:05:09',
      sender: 'Anna',
      text: 'See you at 6',
      kind: 'message',
    });
    expect(c.format).toBe('unknown');
    expect(c.order).toBe('ymd');
    expect(c.ambiguous).toBe(false);
    expect(c.senders).toEqual(['Anna']);
  });

  test('joins an array text with a link piece', () => {
    const c = readTelegram(
      json([
        {
          type: 'message',
          date: '2026-11-20T14:05:09',
          from: 'Anna',
          text: ['see ', { type: 'link', text: 'x.com' }],
        },
      ]),
    );
    expect(c.messages[0].text).toBe('see x.com');
  });

  test('a service line is a system message with an empty sender', () => {
    const c = readTelegram(
      json([{ type: 'service', date: '2026-11-20T14:05:09', actor: 'Anna', action: 'created group "Trip"' }]),
    );
    expect(c.messages[0]).toMatchObject({ kind: 'system', sender: '', text: 'created group "Trip"' });
    expect(c.senders).toEqual([]);
  });

  test('a photo sets the attachment name', () => {
    const c = readTelegram(
      json([{ type: 'message', date: '2026-11-20T14:05:09', from: 'Anna', photo: 'photos/photo_1.jpg', text: '' }]),
    );
    expect(c.messages[0].attachment).toBe('photos/photo_1.jpg');
  });

  test('chatRows drops service lines when system is false', () => {
    const c = readTelegram(
      json([
        { type: 'service', date: '2026-11-20T14:05:00', action: 'Anna joined' },
        { type: 'message', date: '2026-11-20T14:05:09', from: 'Anna', text: 'Hello' },
      ]),
    );
    const rows = chatRows(c, { system: false });
    expect(rows).toHaveLength(2);
    expect(rows[1]).toEqual(['2026-11-20', '14:05:09', 'Anna', 'Hello', '']);
  });

  test('senders keep first-seen order and skip empty senders', () => {
    const c = readTelegram(
      json([
        { type: 'message', date: '2026-11-20T14:05:00', from: 'Ben', text: 'One' },
        { type: 'service', date: '2026-11-20T14:05:01', action: 'Anna joined' },
        { type: 'message', date: '2026-11-20T14:05:02', from: 'Anna', text: 'Two' },
        { type: 'message', date: '2026-11-20T14:05:03', from: 'Ben', text: 'Three' },
      ]),
    );
    expect(c.senders).toEqual(['Ben', 'Anna']);
  });

  test('bad JSON does not throw and returns no messages', () => {
    expect(() => readTelegram('not json')).not.toThrow();
    const c = readTelegram('not json');
    expect(c.messages).toEqual([]);
    expect(c.senders).toEqual([]);
  });
});
