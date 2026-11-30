import { ImageResponse } from 'next/og';
import { loadDoc } from '@/lib/learn/content';

// ponytail: single OG template. Title + topic chip + footer. No custom fonts loaded — falls back to system.
// Add brand font via fetch + ArrayBuffer when a style refresh is wanted.

export const runtime = 'nodejs';

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  let title = 'Learn';
  let topic = '';
  try {
    const doc = loadDoc(slug);
    title = doc.meta.title;
    topic = doc.meta.topic ?? '';
  } catch {
    // fall through to defaults
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: 'linear-gradient(135deg, #0a0f1a 0%, #0f2544 100%)',
          color: '#e6ecf5',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 6,
              textTransform: 'uppercase',
              color: '#60a5fa',
              fontWeight: 600,
            }}
          >
            Learn
          </div>
          {topic && (
            <div
              style={{
                fontSize: 18,
                padding: '6px 14px',
                borderRadius: 8,
                background: 'rgba(96, 165, 250, 0.15)',
                color: '#93c5fd',
                textTransform: 'capitalize',
              }}
            >
              {topic}
            </div>
          )}
        </div>

        <div
          style={{
            fontSize: title.length > 60 ? 56 : 72,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            maxWidth: '90%',
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 24,
            color: '#8aa0bf',
          }}
        >
          <span>hanyrabah.com/learn</span>
          <span>Engineer notes, free.</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
