import { describe, test, expect } from 'vitest';
import {
  readTelegram,
  readTelegramExport,
  telegramTitle,
  findTelegramJson,
} from '../src/lib/telegram';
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
      json([{ type: 'service', date: '2026-11-20T14:05:09', actor: 'Anna', action: 'create_group' }]),
    );
    expect(c.messages[0]).toMatchObject({ kind: 'system', sender: '', text: 'Anna created the group' });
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

  test('service actions become plain sentences with the actor in front', () => {
    const c = readTelegram(
      json([
        { type: 'service', action: 'invite_members', actor: 'Anna', members: ['Ben', 'Cara'] },
        { type: 'service', action: 'pin_message', actor: 'Ben' },
        { type: 'service', action: 'boost_apply' },
        { type: 'service', action: 'boost_apply', actor: 'Cara' },
      ]),
    );
    expect(c.messages[0]).toMatchObject({ text: 'Anna added Ben, Cara', kind: 'system' });
    expect(c.messages[1]).toMatchObject({ text: 'Ben pinned a message', kind: 'system' });
    expect(c.messages[2]).toMatchObject({ text: 'boost apply', kind: 'system' });
    expect(c.messages[3]).toMatchObject({ text: 'Cara boost apply', kind: 'system' });
  });

  test('an omitted photo is marked and gets a plain note', () => {
    const c = readTelegram(
      json([
        {
          type: 'message',
          from: 'Anna',
          text: '',
          photo: '(File not included. Change data exporting settings to download.)',
        },
      ]),
    );
    expect(c.messages[0]).toMatchObject({
      kind: 'omitted',
      attachment: '',
      text: 'photo not included in the export',
    });
  });

  test('an omitted file names the media type when there is one', () => {
    const c = readTelegram(
      json([
        {
          type: 'message',
          from: 'Anna',
          text: '',
          media_type: 'voice_message',
          file: '(File exceeds maximum size. Change data exporting settings to download.)',
        },
      ]),
    );
    expect(c.messages[0]).toMatchObject({
      kind: 'omitted',
      attachment: '',
      text: 'voice message not included in the export',
    });
  });

  test('a sticker with an emoji and no text is labelled', () => {
    const c = readTelegram(json([{ type: 'message', from: 'Anna', text: '', sticker_emoji: '😀' }]));
    expect(c.messages[0].text).toBe('Sticker 😀');
  });
});

describe('readTelegramExport', () => {
  test('a single chat export carries its name and is not full', () => {
    const r = readTelegramExport(
      JSON.stringify({ name: 'Family', messages: [{ type: 'message', text: 'Hi', from: 'Anna' }] }),
    );
    expect(r.name).toBe('Family');
    expect(r.full).toBe(false);
    expect(r.chat.messages).toHaveLength(1);
  });

  test('a full account export is flagged and read as empty', () => {
    const r = readTelegramExport(
      JSON.stringify({ about: '', chats: { list: [{ name: 'X', messages: [] }] } }),
    );
    expect(r.full).toBe(true);
    expect(r.chat.messages).toHaveLength(0);
  });

  const full = JSON.stringify({
    about: '',
    chats: {
      list: [
        {
          name: 'Family',
          messages: [
            { type: 'message', from: 'Anna', text: 'Hello' },
            { type: 'message', from: 'Ben', text: 'Hi' },
          ],
        },
        { name: 'Work', messages: [{ type: 'message', from: 'Cara', text: 'Report due' }] },
      ],
    },
  });

  test('a full account export lists each chat name and message count', () => {
    const r = readTelegramExport(full);
    expect(r.full).toBe(true);
    expect(r.chats).toEqual([
      { name: 'Family', count: 2 },
      { name: 'Work', count: 1 },
    ]);
    expect(r.chat.messages).toHaveLength(0);
  });

  test('pick reads the chosen chat and its name', () => {
    const r = readTelegramExport(full, 1);
    expect(r.name).toBe('Work');
    expect(r.chat.messages).toHaveLength(1);
    expect(r.chat.messages[0]).toMatchObject({ sender: 'Cara', text: 'Report due' });
  });

  test('a pick outside the list returns an empty chat', () => {
    const r = readTelegramExport(full, 5);
    expect(r.chat.messages).toHaveLength(0);
    expect(r.name).toBe('');
    expect(r.chats).toHaveLength(2);
  });
});

describe('telegramTitle', () => {
  test('replaces characters a file name cannot hold', () => {
    expect(telegramTitle('Ann/Bob')).toBe('Telegram chat with Ann-Bob');
  });

  test('an empty name falls back', () => {
    expect(telegramTitle('')).toBe('Telegram chat');
  });
});

describe('findTelegramJson', () => {
  test('finds result.json among zip entries', () => {
    expect(
      findTelegramJson(['ChatExport_2026-11-29/photos/a.jpg', 'ChatExport_2026-11-29/result.json']),
    ).toBe('ChatExport_2026-11-29/result.json');
  });

  test('returns undefined when there is none', () => {
    expect(findTelegramJson(['a.txt'])).toBeUndefined();
  });
});
