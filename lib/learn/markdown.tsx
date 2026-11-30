// ponytail: inline minimal MD renderer. Headings, lists, code fences, inline code, links, bold, italic, paragraphs.
// Swap for react-markdown + remark-gfm + rehype-highlight when we need tables/footnotes/syntax themes.
import React from 'react';

function escape(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function inline(s: string): string {
  let out = escape(s);
  out = out.replace(/`([^`]+)`/g, '<code class="rounded bg-zinc-800/80 px-1.5 py-0.5 text-[0.9em] text-zinc-100">$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a class="text-sky-400 underline underline-offset-2 hover:text-sky-300" href="$2">$1</a>');
  return out;
}

export function renderMarkdown(src: string): React.ReactNode {
  const lines = src.split('\n');
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let key = 0;
  const K = () => `md-${key++}`;

  while (i < lines.length) {
    const line = lines[i];

    // Code fence
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) { buf.push(lines[i]); i++; }
      i++;
      nodes.push(
        <pre key={K()} className="my-4 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm">
          <code className={`language-${lang} text-zinc-100`}>{buf.join('\n')}</code>
        </pre>
      );
      continue;
    }

    // Heading
    const h = line.match(/^(#{1,4})\s+(.+)$/);
    if (h) {
      const level = h[1].length;
      const text = h[2];
      const Tag = (`h${level}`) as 'h1' | 'h2' | 'h3' | 'h4';
      const cls = ['mt-10 mb-4 text-3xl font-semibold tracking-tight', 'mt-8 mb-3 text-2xl font-semibold tracking-tight', 'mt-6 mb-2 text-xl font-semibold', 'mt-4 mb-2 text-lg font-semibold'][level - 1];
      nodes.push(<Tag key={K()} className={cls} dangerouslySetInnerHTML={{ __html: inline(text) }} />);
      i++;
      continue;
    }

    // List
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, ''));
        i++;
      }
      nodes.push(
        <ul key={K()} className="my-4 ml-5 list-disc space-y-1.5 text-zinc-300">
          {items.map((it, j) => <li key={j} dangerouslySetInnerHTML={{ __html: inline(it) }} />)}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ''));
        i++;
      }
      nodes.push(
        <ol key={K()} className="my-4 ml-5 list-decimal space-y-1.5 text-zinc-300">
          {items.map((it, j) => <li key={j} dangerouslySetInnerHTML={{ __html: inline(it) }} />)}
        </ol>
      );
      continue;
    }

    // Blank line
    if (!line.trim()) { i++; continue; }

    // Paragraph (merge consecutive non-blank, non-special lines)
    const buf: string[] = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !lines[i].startsWith('#') && !lines[i].startsWith('```') && !/^[-*]\s/.test(lines[i]) && !/^\d+\.\s/.test(lines[i])) {
      buf.push(lines[i]); i++;
    }
    nodes.push(<p key={K()} className="my-4 leading-relaxed text-zinc-300" dangerouslySetInnerHTML={{ __html: inline(buf.join(' ')) }} />);
  }

  return <>{nodes}</>;
}
