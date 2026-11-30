import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { allSlugs, listDocs, loadDoc } from '@/lib/learn/content';
import { renderMarkdown, extractHeadings } from '@/lib/learn/markdown';
import { ReadingProgress, Toc, PrevNext } from '@/components/LearnReadingUI';

interface Props { params: Promise<{ slug: string[] }> }

export async function generateStaticParams() {
  return allSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const doc = loadDoc(slug);
    const ogPath = `/learn/og/${doc.slug.join('/')}`;
    return {
      title: doc.meta.title,
      description: `${doc.meta.title} — notes from the Learn library.`,
      openGraph: {
        title: doc.meta.title,
        description: `${doc.meta.title} — notes from the Learn library.`,
        images: [{ url: ogPath, width: 1200, height: 630 }],
      },
    };
  } catch {
    return { title: 'Learn' };
  }
}

export default async function LearnDoc({ params }: Props) {
  const { slug } = await params;

  // Topic index view: /learn/topics/<topic>
  if (slug.length === 2 && slug[0] === 'topics') {
    const topic = slug[1];
    const docs = listDocs('topics').filter((d) => d.slug[1] === topic);
    if (docs.length === 0) notFound();
    docs.sort((a, b) => (a.meta.order ?? 999) - (b.meta.order ?? 999));
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-3xl px-6 pt-24 pb-16">
          <Link href="/learn" className="mb-6 inline-block text-sm text-theme-primary hover:text-theme-secondary">← Learn</Link>
          <h1 className="mb-3 text-4xl font-semibold capitalize tracking-tight">{topic}</h1>
          <p className="mb-10 text-muted-foreground">{docs.length} note{docs.length > 1 ? 's' : ''} so far. Click one.</p>
          <ul className="space-y-2">
            {docs.map((d) => (
              <li key={d.slug.join('/')}>
                <Link
                  href={`/learn/${d.slug.join('/')}`}
                  className="group block rounded-lg border border-border/50 bg-card p-4 transition hover:border-theme-primary/40 hover:shadow-md hover:shadow-theme-primary/5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-medium text-foreground group-hover:text-theme-primary">{d.meta.title}</h3>
                    {d.meta.seniority && (
                      <span className="shrink-0 rounded bg-muted px-2 py-0.5 text-xs uppercase tracking-wider text-muted-foreground">
                        {d.meta.seniority}
                      </span>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    );
  }

  // Doc view
  let doc;
  try { doc = loadDoc(slug); } catch { notFound(); }

  // Prev/next within same topic
  const siblings = listDocs('topics')
    .filter((d) => d.meta.topic === doc.meta.topic)
    .sort((a, b) => (a.meta.order ?? 999) - (b.meta.order ?? 999));
  const idx = siblings.findIndex((d) => d.slug.join('/') === doc.slug.join('/'));
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;
  const toHref = (d: typeof doc) => ({ href: `/learn/${d.slug.join('/')}`, title: d.meta.title });

  const headings = extractHeadings(doc.body);
  const body = await renderMarkdown(doc.body);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <ReadingProgress />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 pt-24 pb-16 lg:grid-cols-[1fr_220px]">
        <article className="min-w-0">
          <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground" aria-label="Breadcrumb">
            <Link href="/learn" className="hover:text-theme-primary">Learn</Link>
            <span>/</span>
            <Link href={`/learn/topics/${doc.meta.topic}`} className="capitalize hover:text-theme-primary">{doc.meta.topic}</Link>
          </nav>

          <header className="mb-10 border-b border-border/50 pb-6">
            <h1 className="mb-3 text-4xl font-semibold tracking-tight">{doc.meta.title}</h1>
            <div className="flex flex-wrap gap-2 text-xs">
              {doc.meta.seniority && <span className="rounded bg-muted px-2 py-1 uppercase tracking-wider text-muted-foreground">{doc.meta.seniority}</span>}
              {(doc.meta.tags ?? []).map((t) => <span key={t} className="rounded bg-theme-primary/10 px-2 py-1 text-theme-primary">{t}</span>)}
            </div>
          </header>

          <div className="learn-prose max-w-[68ch] text-[17px] leading-[1.75]">
            {body}
          </div>

          {doc.meta.references && doc.meta.references.length > 0 && (
            <section className="mt-16 border-t border-border/50 pt-6">
              <h2 className="mb-4 text-xl font-semibold text-foreground">References</h2>
              <ul className="space-y-2 text-sm">
                {doc.meta.references.map((r, j) => (
                  <li key={j}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-theme-primary hover:text-theme-secondary"
                    >
                      {r.title}
                    </a>
                    {r.source && <span className="ml-2 text-xs text-muted-foreground">{r.source}</span>}
                    <span className="ml-1 inline-block text-xs text-muted-foreground" aria-hidden>↗</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <PrevNext prev={prev ? toHref(prev) : null} next={next ? toHref(next) : null} />

          <footer className="mt-12 border-t border-border/50 pt-6 text-sm text-muted-foreground">
            Found a mistake? <a className="text-theme-primary hover:text-theme-secondary" href={`https://github.com/HanyRabah/HanyRabah/edit/main/content/learn/${doc.slug.join('/')}.md`}>Edit on GitHub</a>.
          </footer>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <Toc items={headings} />
          </div>
        </aside>
      </div>
    </main>
  );
}
