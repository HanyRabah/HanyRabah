import Link from 'next/link';
import type { Metadata } from 'next';
import { listDocs } from '@/lib/learn/content';

export const metadata: Metadata = {
  title: 'Learn',
  description: 'Free, peer-to-peer engineering notes. Interview prep, fundamentals, and roadmaps that cut past the buzzwords.',
  openGraph: {
    title: 'Learn — Hany Rabah',
    description: 'Free, peer-to-peer engineering notes. Interview prep, fundamentals, and roadmaps.',
    url: 'https://hanyrabah.com/learn',
  },
};

const TOPICS = [
  { slug: 'javascript', name: 'JavaScript', blurb: 'The language itself. Scope, closures, event loop, the stuff that trips people up at 3am.' },
  { slug: 'typescript', name: 'TypeScript', blurb: 'Types that catch real bugs. Generics, unions, inference, the practical edges.' },
  { slug: 'react', name: 'React', blurb: 'Hooks, rendering, state. When memoization helps and when it quietly makes things worse.' },
  { slug: 'nextjs', name: 'Next.js', blurb: 'App Router, Server Components, caching layers, the parts the docs leave vague.' },
  { slug: 'nodejs', name: 'Node.js', blurb: 'Event loop, streams, the module landscape, when to reach for what.', wip: true },
  { slug: 'performance', name: 'Performance', blurb: 'Web Vitals, re-render economics, what actually moves the needle.' },
  { slug: 'fintech', name: 'Fintech', blurb: 'Money, auth, audit trails. The rules you cannot bluff in an interview.' },
  { slug: 'architecture', name: 'Architecture', blurb: 'Decisions you will defend, and testing cultures you build from scratch.' },
  { slug: 'design-exercises', name: 'Design Exercises', blurb: 'Whiteboard prompts. How to think out loud without panicking.' },
  { slug: 'ai', name: 'AI & LLMs', blurb: 'How these models actually work, when to use them, when they will embarrass you.' },
  { slug: 'databases', name: 'Databases', blurb: 'Postgres patterns, indexes, transactions, migrations without downtime.', wip: true },
  { slug: 'system-design', name: 'System Design', blurb: 'Pick the boring architecture. Trade-offs over slogans.', wip: true },
  { slug: 'devops', name: 'DevOps', blurb: 'CI/CD, containers, observability. Just enough to ship safely.', wip: true },
  { slug: 'behavioral', name: 'Behavioral', blurb: 'Tell me about yourself, why leaving, questions to ask. Honest templates.' },
];

const ROADMAPS = [
  { slug: 'frontend', name: 'Frontend Engineer', blurb: 'Junior to Senior. The honest path.' },
  { slug: 'fullstack', name: 'Full-Stack Engineer', blurb: 'What you learn in which order.', wip: true },
  { slug: 'ai-engineer', name: 'AI Engineer', blurb: 'For builders, not researchers.', wip: true },
];

export default function LearnHome() {
  const docs = listDocs('topics');
  const counts = docs.reduce<Record<string, number>>((acc, d) => {
    const t = d.slug[1] ?? 'misc';
    acc[t] = (acc[t] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-6 pt-24 pb-16">
        <header className="mb-14">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-theme-primary">Learn</p>
          <h1 className="mb-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Engineering notes from someone who has shipped.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Free. Written like you would explain it to a teammate over coffee, not a conference stage.
            No &quot;unlock the power of.&quot; No &quot;In today&apos;s fast-paced world.&quot; Just the parts that matter,
            with the trade-offs named out loud.
          </p>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground/80">
            Inspired by <a className="text-theme-primary hover:text-theme-secondary" href="https://roadmap.sh">roadmap.sh</a> and
            the many engineers who wrote the docs that got us here. Contributions welcome via PR.
          </p>
        </header>

        <section className="mb-16">
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Topics</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOPICS.map((t) => {
              const count = counts[t.slug] ?? 0;
              const disabled = t.wip && count === 0;
              return (
                <Link
                  key={t.slug}
                  href={disabled ? '#' : `/learn/topics/${t.slug}`}
                  className={`group rounded-xl border border-border/50 bg-card p-5 transition ${disabled ? 'pointer-events-none opacity-50' : 'hover:border-theme-primary/40 hover:shadow-lg hover:shadow-theme-primary/5'}`}
                >
                  <div className="mb-2 flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-semibold text-foreground">{t.name}</h3>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {count > 0 ? `${count} note${count > 1 ? 's' : ''}` : 'soon'}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{t.blurb}</p>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Version changelogs</h2>
          <Link
            href="/learn/changelogs"
            className="group block rounded-xl border border-border/50 bg-card p-5 transition hover:border-theme-primary/40 hover:shadow-lg hover:shadow-theme-primary/5"
          >
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <h3 className="text-lg font-semibold text-foreground">React, Next.js, Node</h3>
              <span className="shrink-0 text-xs text-muted-foreground">11 versions</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              What changed per major version, in plain language. Breaking changes, migration notes, and the official link.
            </p>
          </Link>
        </section>

        <section>
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Roadmaps</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ROADMAPS.map((r) => (
              <Link
                key={r.slug}
                href={r.wip ? '#' : `/learn/roadmaps/${r.slug}`}
                className={`group rounded-xl border border-border/50 bg-card p-5 transition ${r.wip ? 'pointer-events-none opacity-50' : 'hover:border-theme-primary/40 hover:shadow-lg hover:shadow-theme-primary/5'}`}
              >
                <div className="mb-2 flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-semibold text-foreground">{r.name}</h3>
                  {r.wip && <span className="text-xs text-muted-foreground">soon</span>}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{r.blurb}</p>
              </Link>
            ))}
          </div>
        </section>

        <footer className="mt-20 border-t border-border/50 pt-8 text-sm text-muted-foreground">
          <p>
            Something wrong or missing? Open a PR on{' '}
            <a className="text-theme-primary hover:text-theme-secondary" href="https://github.com/HanyRabah/HanyRabah">GitHub</a>.
            Contribution guide in <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">CONTRIBUTING.md</code>.
          </p>
        </footer>
      </div>
    </main>
  );
}
