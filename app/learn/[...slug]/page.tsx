import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { allSlugs, listDocs, loadDoc } from '@/lib/learn/content';
import { renderMarkdown } from '@/lib/learn/markdown';

interface Props { params: Promise<{ slug: string[] }> }

export async function generateStaticParams() {
  return allSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const doc = loadDoc(slug);
    return {
      title: doc.meta.title,
      description: `${doc.meta.title} — notes from the engineering learn.`,
    };
  } catch {
    return { title: 'Learn' };
  }
}

export default async function LearnDoc({ params }: Props) {
  const { slug } = await params;

  // /learn/topics/<topic> — topic index page
  if (slug.length === 2 && slug[0] === 'topics') {
    const topic = slug[1];
    const docs = listDocs('topics').filter((d) => d.slug[1] === topic);
    if (docs.length === 0) notFound();
    docs.sort((a, b) => (a.meta.order ?? 999) - (b.meta.order ?? 999));
    return (
      <main className="mx-auto max-w-3xl px-6 pt-24 pb-16 text-zinc-100">
        <Link href="/learn" className="mb-6 inline-block text-sm text-sky-400 hover:text-sky-300">← Learn</Link>
        <h1 className="mb-3 text-4xl font-semibold capitalize tracking-tight">{topic}</h1>
        <p className="mb-10 text-zinc-400">{docs.length} note{docs.length > 1 ? 's' : ''} so far. Click one.</p>
        <ul className="space-y-2">
          {docs.map((d) => (
            <li key={d.slug.join('/')}>
              <Link
                href={`/learn/${d.slug.join('/')}`}
                className="group block rounded-lg border border-zinc-800 bg-zinc-900/40 p-4 transition hover:border-sky-700/60 hover:bg-zinc-900"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-medium text-zinc-100 group-hover:text-sky-400">{d.meta.title}</h3>
                  {d.meta.seniority && (
                    <span className="shrink-0 rounded bg-zinc-800 px-2 py-0.5 text-xs uppercase tracking-wider text-zinc-400">
                      {d.meta.seniority}
                    </span>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    );
  }

  // Doc page
  let doc;
  try { doc = loadDoc(slug); } catch { notFound(); }
  return (
    <main className="mx-auto max-w-3xl px-6 pt-24 pb-16 text-zinc-100">
      <Link href={`/learn/topics/${doc.meta.topic}`} className="mb-6 inline-block text-sm text-sky-400 hover:text-sky-300">← {doc.meta.topic}</Link>
      <article>
        <header className="mb-10 border-b border-zinc-800 pb-6">
          <h1 className="mb-3 text-4xl font-semibold tracking-tight">{doc.meta.title}</h1>
          <div className="flex flex-wrap gap-2 text-xs">
            {doc.meta.seniority && <span className="rounded bg-zinc-800 px-2 py-1 uppercase tracking-wider text-zinc-400">{doc.meta.seniority}</span>}
            {(doc.meta.tags ?? []).map((t) => <span key={t} className="rounded bg-sky-950/60 px-2 py-1 text-sky-400">{t}</span>)}
          </div>
        </header>
        <div>{renderMarkdown(doc.body)}</div>
      </article>
      <footer className="mt-16 border-t border-zinc-800 pt-6 text-sm text-zinc-500">
        Found a mistake? <a className="text-sky-400 hover:text-sky-300" href={`https://github.com/HanyRabah/HanyRabah/edit/main/content/learn/${doc.slug.join('/')}.md`}>Edit on GitHub</a>.
      </footer>
    </main>
  );
}
