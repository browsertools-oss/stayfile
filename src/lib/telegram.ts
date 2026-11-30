// Reads the JSON file Telegram's Export chat writes and turns it into messages.
// Plain TypeScript: no DOM and no new dependency.

import type { Chat, ChatMessage } from './whatsapp';

interface Piece {
  text?: string;
}

interface RawMessage {
  type?: string;
  date?: string;
  from?: string;
  text?: string | (string | Piece)[];
  photo?: string;
  file?: string;
  action?: string;
  actor?: string;
  members?: unknown;
  title?: string;
  media_type?: string;
  sticker_emoji?: string;
}

const empty = (): Chat => ({ messages: [], format: 'unknown', order: 'ymd', ambiguous: false, senders: [] });

/** Join a Telegram text field: a string stays as it is, array pieces join in order. */
function textOf(value: RawMessage['text']): string {
  if (typeof value === 'string') return value;
  if (!Array.isArray(value)) return '';
  return value
    .map((piece) => (typeof piece === 'string' ? piece : piece && typeof piece.text === 'string' ? piece.text : ''))
    .join('');
}

/** Turn a service message's action code into a plain sentence. */
function actionText(raw: RawMessage): string {
  const action = typeof raw.action === 'string' ? raw.action : '';
  const members = Array.isArray(raw.members)
    ? raw.members.filter((m): m is string => typeof m === 'string').join(', ')
    : '';
  let phrase: string;
  switch (action) {
    case 'create_group':
      phrase = 'created the group';
      break;
    case 'invite_members':
      phrase = members ? `added ${members}` : 'added members';
      break;
    case 'remove_members':
      phrase = members ? `removed ${members}` : 'removed members';
      break;
    case 'join_group_by_link':
      phrase = 'joined the group by link';
      break;
    case 'pin_message':
      phrase = 'pinned a message';
      break;
    case 'edit_group_title': {
      const title = typeof raw.title === 'string' ? raw.title : '';
      phrase = `changed the group name to ${title}`;
      break;
    }
    case 'phone_call':
      phrase = 'call';
      break;
    default:
      phrase = action.replace(/_/g, ' ');
  }
  const actor = typeof raw.actor === 'string' ? raw.actor : '';
  return actor ? `${actor} ${phrase}` : phrase;
}

interface RawChat {
  name?: unknown;
  messages?: unknown;
}

/** Read one chat object's messages and senders. */
function readChat(data: RawChat): Chat {
  const list = Array.isArray(data.messages) ? (data.messages as RawMessage[]) : [];
  const messages: ChatMessage[] = [];
  for (const raw of list) {
    if (!raw || typeof raw !== 'object') continue;
    const stamp = typeof raw.date === 'string' ? raw.date : '';
    const t = stamp.indexOf('T');
    const date = t >= 0 ? stamp.slice(0, t) : stamp;
    const time = t >= 0 ? stamp.slice(t + 1) : '';
    if (raw.type === 'service') {
      messages.push({
        date,
        time,
        sender: '',
        text: actionText(raw),
        kind: 'system',
      });
      continue;
    }
    const photo = typeof raw.photo === 'string' ? raw.photo : '';
    const file = typeof raw.file === 'string' ? raw.file : '';
    const noteField = photo.startsWith('(') ? 'photo' : file.startsWith('(') ? 'file' : '';
    let text = textOf(raw.text);
    let kind: ChatMessage['kind'] = 'message';
    let attachment = photo || file;
    if (noteField) {
      attachment = '';
      kind = 'omitted';
      if (!text) {
        const media = typeof raw.media_type === 'string' ? raw.media_type.replace(/_/g, ' ') : '';
        text = `${media || noteField} not included in the export`;
      }
    }
    if (!text && typeof raw.sticker_emoji === 'string') text = `Sticker ${raw.sticker_emoji}`;
    messages.push({
      date,
      time,
      sender: typeof raw.from === 'string' ? raw.from : '',
      text,
      attachment,
      kind,
    });
  }

  const senders: string[] = [];
  for (const m of messages) if (m.sender && !senders.includes(m.sender)) senders.push(m.sender);
  return { ...empty(), messages, senders };
}

/**
 * Read a Telegram export: a single chat, or the chat list of a full account
 * export. For a full export, pick chooses the chat to read.
 */
export function readTelegramExport(
  json: string,
  pick = -1,
): { chat: Chat; name: string; full: boolean; chats: { name: string; count: number }[] } {
  let data: {
    name?: unknown;
    messages?: unknown;
    chats?: { list?: unknown };
  };
  try {
    const parsed = JSON.parse(json) as unknown;
    if (!parsed || typeof parsed !== 'object') return { chat: empty(), name: '', full: false, chats: [] };
    data = parsed as typeof data;
  } catch {
    return { chat: empty(), name: '', full: false, chats: [] };
  }
  if (Array.isArray(data.messages)) {
    return {
      chat: readChat(data),
      name: typeof data.name === 'string' ? data.name : '',
      full: false,
      chats: [],
    };
  }
  const list = data.chats?.list;
  if (Array.isArray(list)) {
    const chats = list.map((entry) => {
      const chat = (entry && typeof entry === 'object' ? entry : {}) as RawChat;
      return {
        name: typeof chat.name === 'string' ? chat.name : '',
        count: Array.isArray(chat.messages) ? chat.messages.length : 0,
      };
    });
    if (pick >= 0 && pick < list.length) {
      const entry = list[pick];
      const raw = (entry && typeof entry === 'object' ? entry : {}) as RawChat;
      return {
        chat: readChat(raw),
        name: typeof raw.name === 'string' ? raw.name : '',
        full: true,
        chats,
      };
    }
    return { chat: empty(), name: '', full: true, chats };
  }
  return { chat: empty(), name: '', full: false, chats: [] };
}

export function readTelegram(json: string): Chat {
  return readTelegramExport(json).chat;
}

/** A file name for a Telegram chat print, safe on Windows and macOS. */
export function telegramTitle(name: string): string {
  const clean = name.replace(/[/\\:*?"<>|]/g, '-');
  return clean ? `Telegram chat with ${clean}` : 'Telegram chat';
}

/** The result.json among a zip's entries, if there is one. */
export function findTelegramJson(names: string[]): string | undefined {
  return names.find((name) => name.split(/[/\\]/).pop() === 'result.json');
}
