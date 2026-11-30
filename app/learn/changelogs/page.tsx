import Link from 'next/link';
import type { Metadata } from 'next';
import { listChangelogs } from '@/lib/learn/content';

export const metadata: Metadata = {
  title: 'Version changelogs',
  description: 'What changed in React, Next.js and Node.js, by major version.',
};

const TECH_LABEL: Record<string, string> = { react: 'React', nextjs: 'Next.js', node: 'Node.js' };
const TECH_ORDER = ['react', 'nextjs', 'node'] as const;

export default function ChangelogsIndex() {
  const all = listChangelogs();
  // group by tech, sort versions desc
  const grouped = TECH_ORDER.map((tech) => ({
    tech,
    entries: all
      .filter((e) => e.tech === tech)
      .sort((a, b) => Number(b.version) - Number(a.version)),
  }));

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-6 pt-24 pb-16">
        <Link href="/learn" className="mb-6 inline-block text-sm text-theme-primary hover:text-theme-secondary">← Learn</Link>
        <h1 className="mb-3 text-4xl font-semibold tracking-tight">Version changelogs</h1>
        <p className="mb-12 max-w-2xl text-muted-foreground">
          What actually changed per major version of the stack we use every day. Written for the engineer about to run a migration.
        </p>
        <div className="grid gap-10 md:grid-cols-3">
          {grouped.map((g) => (
            <section key={g.tech}>
              <h2 className="mb-4 text-2xl font-semibold">{TECH_LABEL[g.tech]}</h2>
              <ul className="space-y-2">
                {g.entries.map((e) => (
                  <li key={e.version}>
                    <Link
                      href={`/learn/changelogs/${g.tech}/${e.version}`}
                      className="group block rounded-lg border border-border/50 bg-card p-3 transition hover:border-theme-primary/40"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-medium group-hover:text-theme-primary">{e.title}</span>
                        {e.released && (
                          <span className="text-xs text-muted-foreground">
                            {new Date(e.released).getFullYear()}
                          </span>
                        )}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
