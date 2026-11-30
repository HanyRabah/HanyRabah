import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Node { id: string; x: number; y: number; label: string; href?: string; status?: 'core' | 'extra'; }

const ROADMAPS: Record<string, { title: string; subtitle: string; nodes: Node[]; edges: [string, string][] }> = {
  frontend: {
    title: 'Frontend Engineer',
    subtitle: 'The honest path from junior to senior. Learn the fundamentals before the frameworks.',
    nodes: [
      { id: 'html', x: 300, y: 40, label: 'HTML + Semantics', status: 'core' },
      { id: 'css', x: 300, y: 120, label: 'CSS: Box, Flex, Grid', status: 'core' },
      { id: 'js', x: 300, y: 200, label: 'JavaScript Fundamentals', href: '/learn/topics/javascript', status: 'core' },
      { id: 'ts', x: 300, y: 280, label: 'TypeScript', href: '/learn/topics/typescript', status: 'core' },
      { id: 'tools', x: 100, y: 280, label: 'Git · npm · DevTools', status: 'core' },
      { id: 'a11y', x: 500, y: 280, label: 'Accessibility', status: 'core' },
      { id: 'react', x: 300, y: 380, label: 'React: Hooks + State', href: '/learn/topics/react', status: 'core' },
      { id: 'next', x: 300, y: 460, label: 'Next.js: Routing + SSR', href: '/learn/topics/nextjs', status: 'core' },
      { id: 'data', x: 100, y: 460, label: 'Data: React Query', status: 'extra' },
      { id: 'test', x: 500, y: 460, label: 'Testing: Jest + Playwright', status: 'core' },
      { id: 'perf', x: 300, y: 540, label: 'Performance + Web Vitals', href: '/learn/topics/performance', status: 'core' },
      { id: 'ci', x: 100, y: 540, label: 'CI/CD', status: 'extra' },
      { id: 'sec', x: 500, y: 540, label: 'Security Basics', status: 'core' },
      { id: 'arch', x: 300, y: 620, label: 'Architecture at Scale', href: '/learn/topics/architecture', status: 'extra' },
    ],
    edges: [
      ['html', 'css'], ['css', 'js'], ['js', 'ts'], ['js', 'tools'], ['js', 'a11y'],
      ['ts', 'react'], ['react', 'next'], ['react', 'data'], ['react', 'test'],
      ['next', 'perf'], ['test', 'ci'], ['perf', 'sec'], ['perf', 'arch'],
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(ROADMAPS).map((slug) => ({ slug }));
}

export default async function Roadmap({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const rm = ROADMAPS[slug];
  if (!rm) notFound();

  const byId = new Map(rm.nodes.map((n) => [n.id, n]));
  const W = 600;
  const H = 700;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-6 pt-24 pb-16">
        <Link href="/learn" className="mb-6 inline-block text-sm text-theme-primary hover:text-theme-secondary">← Learn</Link>
        <h1 className="mb-2 text-4xl font-semibold tracking-tight">{rm.title}</h1>
        <p className="mb-10 max-w-2xl text-muted-foreground">{rm.subtitle}</p>

        <div className="overflow-x-auto rounded-xl border border-border/50 bg-card p-4">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ maxWidth: W, margin: '0 auto', display: 'block' }}>
            {rm.edges.map(([a, b], i) => {
              const na = byId.get(a); const nb = byId.get(b);
              if (!na || !nb) return null;
              return (
                <line key={i} x1={na.x} y1={na.y + 18} x2={nb.x} y2={nb.y - 18} stroke="currentColor" className="text-border" strokeWidth={1.5} strokeDasharray="4 3" />
              );
            })}
            {rm.nodes.map((n) => {
              const extra = n.status === 'extra';
              const content = (
                <g>
                  <rect x={n.x - 90} y={n.y - 18} width={180} height={36} rx={8}
                    className={extra ? 'fill-muted stroke-border' : 'fill-theme-primary/10 stroke-theme-primary'} strokeWidth={1.5} />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize={13}
                    className="fill-foreground" fontFamily="Inter, system-ui, sans-serif">{n.label}</text>
                </g>
              );
              return n.href ? (
                <Link key={n.id} href={n.href}>
                  <g className="cursor-pointer transition-opacity hover:opacity-80">{content}</g>
                </Link>
              ) : (
                <g key={n.id}>{content}</g>
              );
            })}
          </svg>
        </div>

        <div className="mt-6 flex flex-wrap gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-2"><span className="inline-block h-3 w-3 rounded border border-theme-primary bg-theme-primary/10" /> Core</span>
          <span className="flex items-center gap-2"><span className="inline-block h-3 w-3 rounded border border-border bg-muted" /> Nice to have</span>
          <span className="ml-auto">Linked nodes have notes.</span>
        </div>
      </div>
    </main>
  );
}
