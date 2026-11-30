// ponytail: minimal inline MD renderer. Headings, lists, code fences, inline code, links, bold, italic, paragraphs.
// Swap for react-markdown + remark-gfm when tables are needed. Code highlighting uses shiki (see renderMarkdown).
import React from 'react';
import { codeToHtml } from 'shiki';
import CodeBlock from '@/components/LearnCodeBlock';

function escape(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function slugify(s: string): string {
  return s.toLowerCase().trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export interface Heading { id: string; text: string; level: 2 | 3 }

export function extractHeadings(src: string): Heading[] {
  const out: Heading[] = [];
  const used = new Map<string, number>();
  for (const line of src.split('\n')) {
    const m = line.match(/^(##|###)\s+(.+)$/);
    if (!m) continue;
    const level = m[1].length as 2 | 3;
    const text = m[2].replace(/\*\*|\*|`/g, '').trim();
    let id = slugify(text);
    const n = (used.get(id) ?? 0) + 1;
    used.set(id, n);
    if (n > 1) id = `${id}-${n}`;
    out.push({ id, text, level });
  }
  return out;
}

function inline(s: string): string {
  let out = escape(s);
  out = out.replace(/`([^`]+)`/g, '<code class="rounded bg-muted px-1.5 py-0.5 text-[0.9em] text-foreground">$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a class="text-theme-primary underline underline-offset-2 hover:text-theme-secondary" href="$2">$1</a>');
  return out;
}

export async function renderMarkdown(src: string): Promise<React.ReactNode> {
  const lines = src.split('\n');
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let key = 0;
  const K = () => `md-${key++}`;
  const headingIds = new Map<string, number>();

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith('```')) {
      // Parse fence info: ```lang title="path/to/file.ts"
      const info = line.slice(3).trim();
      const titleMatch = info.match(/title=["']([^"']+)["']/);
      const title = titleMatch?.[1];
      const lang = info.replace(/title=["'][^"']+["']/, '').trim() || 'text';
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) { buf.push(lines[i]); i++; }
      i++;
      const raw = buf.join('\n');
      let html = '';
      try {
        html = await codeToHtml(raw, {
          lang,
          themes: { dark: 'github-dark', light: 'github-light' },
          defaultColor: false, // emit CSS vars so our theme toggle switches themes
        });
      } catch {
        // Unknown lang: fall back to plain text with the same theme shape.
        html = await codeToHtml(raw, {
          lang: 'text',
          themes: { dark: 'github-dark', light: 'github-light' },
          defaultColor: false,
        });
      }
      nodes.push(
        <CodeBlock key={K()} title={title} lang={lang} raw={raw} html={html} />
      );
      continue;
    }

    const h = line.match(/^(#{1,4})\s+(.+)$/);
    if (h) {
      const level = h[1].length;
      const text = h[2];
      const Tag = (`h${level}`) as 'h1' | 'h2' | 'h3' | 'h4';
      const cls = [
        'mt-10 mb-4 text-3xl font-semibold tracking-tight text-foreground scroll-mt-24',
        'mt-10 mb-3 text-2xl font-semibold tracking-tight text-foreground scroll-mt-24',
        'mt-8 mb-2 text-xl font-semibold text-foreground scroll-mt-24',
        'mt-6 mb-2 text-lg font-semibold text-foreground scroll-mt-24',
      ][level - 1];
      // Only H2/H3 get IDs (TOC targets).
      let id: string | undefined;
      if (level === 2 || level === 3) {
        const plain = text.replace(/\*\*|\*|`/g, '').trim();
        let s = slugify(plain);
        const n = (headingIds.get(s) ?? 0) + 1;
        headingIds.set(s, n);
        if (n > 1) s = `${s}-${n}`;
        id = s;
      }
      nodes.push(<Tag key={K()} id={id} className={cls} dangerouslySetInnerHTML={{ __html: inline(text) }} />);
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
