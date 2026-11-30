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
  { slug: 'typescript', name: 'TypeScript', blurb: 'Types that catch real bugs. Generics, unions, inference, the practical edges.', wip: true },
  { slug: 'react', name: 'React', blurb: 'Hooks, rendering, state. When memoization helps and when it quietly makes things worse.', wip: true },
  { slug: 'nextjs', name: 'Next.js', blurb: 'App Router, Server Components, caching layers, the parts the docs leave vague.', wip: true },
  { slug: 'nodejs', name: 'Node.js', blurb: 'Event loop, streams, the module landscape, when to reach for what.', wip: true },
  { slug: 'databases', name: 'Databases', blurb: 'Postgres patterns, indexes, transactions, migrations without downtime.', wip: true },
  { slug: 'system-design', name: 'System Design', blurb: 'Pick the boring architecture. Trade-offs over slogans.', wip: true },
  { slug: 'ai', name: 'AI & LLMs', blurb: 'How these models actually work, when to use them, when they will embarrass you.', wip: true },
  { slug: 'devops', name: 'DevOps', blurb: 'CI/CD, containers, observability. Just enough to ship safely.', wip: true },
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
    <main className="mx-auto max-w-5xl px-6 pt-24 pb-16 text-zinc-100">
      <header className="mb-14">
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-sky-400">Learn</p>
        <h1 className="mb-5 text-4xl font-semibold tracking-tight sm:text-5xl">
          Engineering notes from someone who has shipped.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-400">
          Free. Written like you would explain it to a teammate over coffee, not a conference stage.
          No "unlock the power of." No "In today&apos;s fast-paced world." Just the parts that matter,
          with the trade-offs named out loud.
        </p>
        <p className="mt-4 max-w-2xl text-sm text-zinc-500">
          Inspired by <a className="text-sky-400 hover:text-sky-300" href="https://roadmap.sh">roadmap.sh</a> and
          the many engineers who wrote the docs that got us here. Contributions welcome via PR.
        </p>
      </header>

      <section className="mb-16">
        <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-zinc-500">Topics</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((t) => {
            const count = counts[t.slug] ?? 0;
            return (
              <Link
                key={t.slug}
                href={t.wip && count === 0 ? '#' : `/learn/topics/${t.slug}`}
                className={`group rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition ${t.wip && count === 0 ? 'cursor-not-allowed opacity-50' : 'hover:border-sky-700/60 hover:bg-zinc-900'}`}
              >
                <div className="mb-2 flex items-baseline justify-between">
                  <h3 className="text-lg font-semibold text-zinc-100">{t.name}</h3>
                  <span className="text-xs text-zinc-500">
                    {count > 0 ? `${count} note${count > 1 ? 's' : ''}` : 'soon'}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-zinc-400">{t.blurb}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-zinc-500">Roadmaps</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROADMAPS.map((r) => (
            <Link
              key={r.slug}
              href={r.wip ? '#' : `/learn/roadmaps/${r.slug}`}
              className={`group rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition ${r.wip ? 'cursor-not-allowed opacity-50' : 'hover:border-sky-700/60 hover:bg-zinc-900'}`}
            >
              <div className="mb-2 flex items-baseline justify-between">
                <h3 className="text-lg font-semibold text-zinc-100">{r.name}</h3>
                {r.wip && <span className="text-xs text-zinc-500">soon</span>}
              </div>
              <p className="text-sm leading-relaxed text-zinc-400">{r.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="mt-20 border-t border-zinc-800 pt-8 text-sm text-zinc-500">
        <p>
          Something wrong or missing? Open a PR on{' '}
          <a className="text-sky-400 hover:text-sky-300" href="https://github.com/HanyRabah/HanyRabah">GitHub</a>.
          Contribution guide in <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-300">CONTRIBUTING.md</code>.
        </p>
      </footer>
    </main>
  );
}
