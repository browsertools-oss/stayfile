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

export function readTelegram(json: string): Chat {
  const messages: ChatMessage[] = [];
  try {
    const data = JSON.parse(json) as { messages?: unknown };
    const list = Array.isArray(data?.messages) ? data.messages : [];
    for (const raw of list as RawMessage[]) {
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
          text: typeof raw.action === 'string' ? raw.action : '',
          kind: 'system',
        });
        continue;
      }
      messages.push({
        date,
        time,
        sender: typeof raw.from === 'string' ? raw.from : '',
        text: textOf(raw.text),
        attachment: raw.photo ?? raw.file ?? '',
        kind: 'message',
      });
    }
  } catch {
    return empty();
  }
  const senders: string[] = [];
  for (const m of messages) if (m.sender && !senders.includes(m.sender)) senders.push(m.sender);
  return { ...empty(), messages, senders };
}
