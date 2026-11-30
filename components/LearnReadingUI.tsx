'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export function ReadingProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setP(total > 0 ? Math.min(100, Math.max(0, (h.scrollTop / total) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent">
      <div
        className="h-full bg-theme-primary transition-[width] duration-75"
        style={{ width: `${p}%` }}
      />
    </div>
  );
}

export interface TocItem { id: string; text: string; level: 2 | 3 }

export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (items.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 },
    );
    for (const it of items) {
      const el = document.getElementById(it.id);
      if (el) obs.observe(el);
    }
    return () => obs.disconnect();
  }, [items]);

  if (items.length < 2) return null;
  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">On this page</p>
      <ul className="space-y-1.5 border-l border-border/50">
        {items.map((it) => (
          <li key={it.id} className={it.level === 3 ? 'pl-6' : 'pl-3'}>
            <a
              href={`#${it.id}`}
              className={
                'block border-l-2 py-0.5 pl-3 -ml-px transition-colors ' +
                (active === it.id
                  ? 'border-theme-primary text-theme-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground')
              }
            >
              {it.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function PrevNext({ prev, next }: {
  prev?: { href: string; title: string } | null;
  next?: { href: string; title: string } | null;
}) {
  if (!prev && !next) return null;
  return (
    <nav aria-label="Previous and next" className="mt-12 grid gap-3 border-t border-border/50 pt-6 sm:grid-cols-2">
      {prev ? (
        <Link
          href={prev.href}
          className="group rounded-lg border border-border/50 p-4 transition hover:border-theme-primary/40"
        >
          <span className="text-xs text-muted-foreground">← Previous</span>
          <span className="mt-1 block font-medium text-foreground group-hover:text-theme-primary">{prev.title}</span>
        </Link>
      ) : <span />}
      {next ? (
        <Link
          href={next.href}
          className="group rounded-lg border border-border/50 p-4 text-right transition hover:border-theme-primary/40 sm:text-right"
        >
          <span className="text-xs text-muted-foreground">Next →</span>
          <span className="mt-1 block font-medium text-foreground group-hover:text-theme-primary">{next.title}</span>
        </Link>
      ) : <span />}
    </nav>
  );
}
