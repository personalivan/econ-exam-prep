// Минималистичный рендер markdown-lite для конспектов:
// ## / ### заголовки, **жирный**, списки «-», абзацы
import type { ReactNode } from 'react';

function inline(text: string, keyPrefix: string): ReactNode[] {
  // разбиваем по **bold**
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={`${keyPrefix}-b${i}`}>{part}</strong>
    ) : (
      <span key={`${keyPrefix}-s${i}`}>{part}</span>
    ),
  );
}

export function renderMarkdown(src: string): ReactNode[] {
  const lines = src.split('\n');
  const out: ReactNode[] = [];
  let list: string[] = [];

  const flushList = (key: string) => {
    if (list.length) {
      out.push(
        <ul key={`ul-${key}`}>
          {list.map((item, i) => (
            <li key={i}>{inline(item, `li-${key}-${i}`)}</li>
          ))}
        </ul>,
      );
      list = [];
    }
  };

  lines.forEach((raw, i) => {
    const line = raw.trimEnd();
    const key = String(i);
    if (line.startsWith('### ')) {
      flushList(key);
      out.push(<h4 key={key}>{inline(line.slice(4), key)}</h4>);
    } else if (line.startsWith('## ')) {
      flushList(key);
      out.push(<h3 key={key}>{inline(line.slice(3), key)}</h3>);
    } else if (line.startsWith('- ')) {
      list.push(line.slice(2));
    } else if (line === '') {
      flushList(key);
    } else {
      flushList(key);
      out.push(<p key={key}>{inline(line, key)}</p>);
    }
  });
  flushList('end');
  return out;
}
