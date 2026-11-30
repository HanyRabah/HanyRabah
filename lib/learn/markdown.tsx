// ponytail: minimal inline MD renderer. Headings, lists, code fences, inline code, links, bold, italic, paragraphs.
// Swap for react-markdown + remark-gfm + rehype-highlight when tables / syntax themes are needed.
import React from 'react';

function escape(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function inline(s: string): string {
  let out = escape(s);
  out = out.replace(/`([^`]+)`/g, '<code class="rounded bg-muted px-1.5 py-0.5 text-[0.9em] text-foreground">$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a class="text-theme-primary underline underline-offset-2 hover:text-theme-secondary" href="$2">$1</a>');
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

    if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) { buf.push(lines[i]); i++; }
      i++;
      nodes.push(
        <pre key={K()} className="my-4 overflow-x-auto rounded-lg border border-border/50 bg-muted/40 p-4 text-sm">
          <code className={`language-${lang} text-foreground`}>{buf.join('\n')}</code>
        </pre>
      );
      continue;
    }

    const h = line.match(/^(#{1,4})\s+(.+)$/);
    if (h) {
      const level = h[1].length;
      const text = h[2];
      const Tag = (`h${level}`) as 'h1' | 'h2' | 'h3' | 'h4';
      const cls = [
        'mt-10 mb-4 text-3xl font-semibold tracking-tight text-foreground',
        'mt-8 mb-3 text-2xl font-semibold tracking-tight text-foreground',
        'mt-6 mb-2 text-xl font-semibold text-foreground',
        'mt-4 mb-2 text-lg font-semibold text-foreground',
      ][level - 1];
      nodes.push(<Tag key={K()} className={cls} dangerouslySetInnerHTML={{ __html: inline(text) }} />);
      i++;
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, ''));
        i++;
      }
      nodes.push(
        <ul key={K()} className="my-4 ml-5 list-disc space-y-1.5 text-muted-foreground">
          {items.map((it, j) => <li key={j} dangerouslySetInnerHTML={{ __html: inline(it) }} />)}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ''));
        i++;
      }
      nodes.push(
        <ol key={K()} className="my-4 ml-5 list-decimal space-y-1.5 text-muted-foreground">
          {items.map((it, j) => <li key={j} dangerouslySetInnerHTML={{ __html: inline(it) }} />)}
        </ol>
      );
      continue;
    }

    if (!line.trim()) { i++; continue; }

    const buf: string[] = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !lines[i].startsWith('#') && !lines[i].startsWith('```') && !/^[-*]\s/.test(lines[i]) && !/^\d+\.\s/.test(lines[i])) {
      buf.push(lines[i]); i++;
    }
    nodes.push(<p key={K()} className="my-4 leading-relaxed text-muted-foreground" dangerouslySetInnerHTML={{ __html: inline(buf.join(' ')) }} />);
  }

  return <>{nodes}</>;
}
