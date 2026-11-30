import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { listChangelogs } from '@/lib/learn/content';
import { renderMarkdown, extractHeadings } from '@/lib/learn/markdown';
import { ReadingProgress, Toc } from '@/components/LearnReadingUI';

interface Props { params: Promise<{ tech: string; version: string }> }

const TECH_LABEL: Record<string, string> = { react: 'React', nextjs: 'Next.js', node: 'Node.js' };

export async function generateStaticParams() {
  return listChangelogs().map((e) => ({ tech: e.tech, version: e.version }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tech, version } = await params;
  const entry = listChangelogs().find((e) => e.tech === tech && e.version === version);
  if (!entry) return { title: 'Changelog' };
  return {
    title: `${entry.title} changelog`,
    description: `What changed in ${entry.title}, and what to do about it.`,
  };
}

export default async function ChangelogPage({ params }: Props) {
  const { tech, version } = await params;
  const entry = listChangelogs().find((e) => e.tech === tech && e.version === version);
  if (!entry) notFound();

  const headings = extractHeadings(entry.body);
  const body = await renderMarkdown(entry.body);
  const label = TECH_LABEL[tech] ?? tech;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <ReadingProgress />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 pt-24 pb-16 lg:grid-cols-[1fr_220px]">
        <article className="min-w-0">
          <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground" aria-label="Breadcrumb">
            <Link href="/learn" className="hover:text-theme-primary">Learn</Link>
            <span>/</span>
            <Link href="/learn/changelogs" className="hover:text-theme-primary">Changelogs</Link>
            <span>/</span>
            <span>{label}</span>
          </nav>

          <header className="mb-10 border-b border-border/50 pb-6">
            <h1 className="mb-3 text-4xl font-semibold tracking-tight">{entry.title}</h1>
            {entry.released && (
              <p className="text-sm text-muted-foreground">
                Released {new Date(entry.released).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            )}
          </header>

          <div className="learn-prose max-w-[68ch] text-[17px] leading-[1.75]">
            {body}
          </div>

          <footer className="mt-12 border-t border-border/50 pt-6 text-sm text-muted-foreground">
            Found a mistake? <a className="text-theme-primary hover:text-theme-secondary" href={`https://github.com/HanyRabah/HanyRabah/edit/main/content/learn/changelogs/${tech}/${version}.md`}>Edit on GitHub</a>.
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
