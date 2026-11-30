import fs from 'node:fs';
import path from 'node:path';

// ponytail: fs + simple frontmatter parser, no gray-matter dep. Swap if frontmatter gets complex.
const ROOT = path.join(process.cwd(), 'content', 'learn');

export interface Reference {
  title: string;
  url: string;
  source?: string;
}

export interface DocMeta {
  title: string;
  topic: string;
  seniority?: 'junior' | 'mid' | 'senior' | 'staff';
  position?: string[];
  tags?: string[];
  order?: number;
  references?: Reference[];
  updated?: string;
}

export interface Doc {
  slug: string[];
  meta: DocMeta;
  body: string;
}

function parseFrontmatter(raw: string): { meta: DocMeta; body: string } {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { meta: { title: 'Untitled', topic: 'misc' }, body: raw };
  const meta: Record<string, unknown> = {};
  const lines = m[1].split('\n');

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Multi-line list: `references:` followed by `  - Title | url [| source]`
    const listHead = line.match(/^(\w+):\s*$/);
    if (listHead) {
      const key = listHead[1];
      const items: unknown[] = [];
      while (i + 1 < lines.length && /^\s+-\s+/.test(lines[i + 1])) {
        const item = lines[++i].replace(/^\s+-\s+/, '').trim();
        if (key === 'references') {
          const parts = item.split('|').map(s => s.trim().replace(/^["']|["']$/g, ''));
          if (parts[1]) items.push({ title: parts[0], url: parts[1], source: parts[2] });
        } else {
          items.push(item.replace(/^["']|["']$/g, ''));
        }
      }
      meta[key] = items;
      continue;
    }

    const kv = line.match(/^(\w+):\s*(.+)$/);
    if (!kv) continue;
    const [, k, v] = kv;
    if (v.startsWith('[')) {
      meta[k] = v.replace(/[\[\]]/g, '').split(',').map(s => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    } else {
      meta[k] = v.replace(/^["']|["']$/g, '');
    }
  }
  return { meta: meta as unknown as DocMeta, body: m[2] };
}

function walk(dir: string, rel: string[] = []): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, [...rel, entry.name]));
    else if (entry.name.endsWith('.md')) {
      const slug = [...rel, entry.name.replace(/\.md$/, '')];
      out.push(slug.join('/'));
    }
  }
  return out;
}

export function listDocs(kind: 'topics' | 'roadmaps' | 'changelogs' = 'topics'): Doc[] {
  const base = path.join(ROOT, kind);
  return walk(base).map((slugStr) => loadDoc([kind, ...slugStr.split('/')]));
}

export interface ChangelogEntry {
  tech: 'react' | 'nextjs' | 'node';
  version: string;
  title: string;
  released?: string;
  body: string;
}

export function listChangelogs(): ChangelogEntry[] {
  const docs = listDocs('changelogs');
  return docs.map((d) => {
    const m = d.meta as unknown as { tech: ChangelogEntry['tech']; version: string; released?: string };
    return { tech: m.tech, version: m.version, title: d.meta.title, released: m.released, body: d.body };
  });
}

export function loadDoc(slug: string[]): Doc {
  const file = path.join(ROOT, ...slug) + '.md';
  const raw = fs.readFileSync(file, 'utf8');
  const { meta, body } = parseFrontmatter(raw);
  return { slug, meta, body };
}

export function allSlugs(): string[][] {
  const topics = walk(path.join(ROOT, 'topics')).map(s => ['topics', ...s.split('/')]);
  return topics;
}
